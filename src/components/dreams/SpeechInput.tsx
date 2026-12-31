'use client';

declare global {
  interface Window {
    webkitSpeechRecognition: any;
  }
}

import { useState, useCallback } from 'react';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import React from 'react';

interface SpeechInputProps {
  onTranscript: (text: string) => void;
}

export function SpeechInput({ onTranscript }: SpeechInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  const startListening = useCallback(() => {
    try {
      if (!('webkitSpeechRecognition' in window)) {
        toast.error('Speech recognition is not supported in your browser');
        return;
      }

      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        toast.success('Listening...');
      };

      recognition.onresult = (event: any) => {
        const lastResult = event.results[event.results.length - 1];
        if (lastResult.isFinal) {
          const transcript = lastResult[0].transcript;
          onTranscript(transcript);
        }
      };

      recognition.onerror = (event: { error: string }) => {
        console.error('Speech recognition error:', event.error);
        toast.error('Failed to recognize speech');
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognition);
      recognition.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      toast.error('Failed to start speech recognition');
      setIsListening(false);
    }
  }, [onTranscript]);

  const stopListening = useCallback(() => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
      toast.success('Stopped listening');
    }
  }, [recognition]);

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={isListening ? stopListening : startListening}
      className="paper-link -ml-3"
    >
      {isListening ? 'Stop dictating' : 'Dictate entry'}
    </Button>
  );
}
