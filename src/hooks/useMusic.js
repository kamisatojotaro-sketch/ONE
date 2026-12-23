import { useState, useEffect, useCallback } from 'react';
import { getDB } from '../db';
import { deleteLocalAudio } from '../utils/localAudioStore';
import { isDuplicateTrack } from '../utils/trackDedupe';

export function useMusic() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshTracks = useCallback(async () => {
    try {
      const db = await getDB();
      let allTracks = [];
      try {
        allTracks = await db.getAllFromIndex('music_events', 'createdAt');
        allTracks.reverse();
      } catch {
        allTracks = (await db.getAll('music_events')) || [];
        allTracks.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      }
      setTracks(allTracks);
    } catch (err) {
      console.error('Error fetching music tracks:', err);
      setTracks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshTracks();
  }, [refreshTracks]);

  const addTrack = async (trackData) => {
    try {
      const db = await getDB();
      const existingAll = (await db.getAll('music_events')) || [];
      const dup = existingAll.find((item) => isDuplicateTrack(item, trackData));
      if (dup) {
        const targetPlaylist = (trackData.playlist || '').trim();
        const dupPlaylist = (dup.playlist || '').trim();
        // If user wants it inside a different playlist, assign it cleanly instead of creating a duplicate
        if (targetPlaylist && targetPlaylist !== dupPlaylist) {
          const moved = { ...dup, playlist: targetPlaylist, updatedAt: new Date().toISOString() };
          await db.put('music_events', moved);
          await refreshTracks();
          return { ...moved, _status: 'moved_to_playlist' };
        }
        return { ...dup, _status: 'duplicate' };
      }

      const id = crypto.randomUUID();
      const now = new Date().toISOString();
      const newTrack = {
        ...trackData,
        id,
        createdAt: now,
        updatedAt: now,
      };
      await db.put('music_events', newTrack);
      await refreshTracks();
      return { ...newTrack, _status: 'added' };
    } catch (error) {
      console.error('Error adding track:', error);
      throw error;
    }
  };

  const addTracksBulk = async (trackList) => {
    if (!Array.isArray(trackList) || trackList.length === 0) return [];
    const db = await getDB();
    const existingAll = (await db.getAll('music_events')) || [];
    const seen = [...existingAll];
    const tx = db.transaction('music_events', 'readwrite');
    const now = Date.now();
    const created = [];
    for (let i = 0; i < trackList.length; i++) {
      const candidate = trackList[i];
      if (seen.some((item) => isDuplicateTrack(item, candidate))) continue;
      const iso = new Date(now - i).toISOString();
      const item = {
        ...candidate,
        id: crypto.randomUUID(),
        createdAt: iso,
        updatedAt: iso,
      };
      await tx.store.put(item);
      seen.push(item);
      created.push(item);
    }
    await tx.done;
    await refreshTracks();
    return created;
  };

  const updateTrack = async (id, updates) => {
    try {
      const db = await getDB();
      const track = await db.get('music_events', id);
      if (!track) throw new Error('Track not found');
      
      const updated = {
        ...track,
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      await db.put('music_events', updated);
      await refreshTracks();
      return updated;
    } catch (error) {
      console.error('Error updating track:', error);
      throw error;
    }
  };

  const updateTracksBulk = async (ids, updates) => {
    if (!Array.isArray(ids) || ids.length === 0) return;
    const db = await getDB();
    const tx = db.transaction('music_events', 'readwrite');
    const now = new Date().toISOString();
    for (const id of ids) {
      const existing = await tx.store.get(id);
      if (existing) {
        await tx.store.put({
          ...existing,
          ...updates,
          updatedAt: now,
        });
      }
    }
    await tx.done;
    await refreshTracks();
  };

  const deleteTrack = async (id) => {
    try {
      const db = await getDB();
      await db.delete('music_events', id);
      await deleteLocalAudio(id);
      await refreshTracks();
    } catch (error) {
      console.error('Error deleting track:', error);
      throw error;
    }
  };

  const deleteTracksBulk = async (ids) => {
    if (!Array.isArray(ids) || ids.length === 0) return;
    const db = await getDB();
    const tx = db.transaction('music_events', 'readwrite');
    for (const id of ids) {
      await tx.store.delete(id);
    }
    await tx.done;
    for (const id of ids) {
      await deleteLocalAudio(id);
    }
    await refreshTracks();
  };

  return { tracks, loading, addTrack, addTracksBulk, updateTrack, updateTracksBulk, deleteTrack, deleteTracksBulk, refreshTracks };
}
