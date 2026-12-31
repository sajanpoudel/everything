'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { SpeechInput } from '../dreams/SpeechInput';
import { toast } from 'sonner';
import React from 'react';

export function NewDreamForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });

  const handleSpeechInput = useCallback((text: string) => {
    setFormData((prev) => ({
      ...prev,
      content: (prev.content + ' ' + text).trim(),
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error('Add a title and write a few words about your dream.');
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch('/api/dreams', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to create dream');
      }

      const dream = await response.json();
      toast.success('Entry saved');
      router.push(`/dreams/${dream.id}`);
    } catch (error) {
      console.error('Error creating dream:', error);
      toast.error('Could not save the entry. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="entry-title" className="mb-2 block text-sm font-medium">
          Title
        </label>
        <input
          id="entry-title"
          type="text"
          required
          placeholder="The bridge out past the reeds"
          value={formData.title}
          onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
          className="paper-input"
        />
      </div>
      <div>
        <label htmlFor="entry-content" className="mb-2 block text-sm font-medium">
          What do you remember?
        </label>
        <textarea
          id="entry-content"
          required
          rows={8}
          value={formData.content}
          onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
          className="paper-input resize-y leading-relaxed"
        />
        <div className="mt-2">
          <SpeechInput onTranscript={handleSpeechInput} />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--paper-line)] pt-5">
        <p className="text-sm text-[var(--paper-muted)]">Saved to your private journal.</p>
        <button type="submit" className="paper-button" disabled={isLoading}>
          {isLoading ? 'Saving…' : 'Save entry'}
        </button>
      </div>
    </form>
  );
}
