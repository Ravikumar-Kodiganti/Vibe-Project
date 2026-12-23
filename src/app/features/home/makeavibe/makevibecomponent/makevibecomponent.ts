import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';

interface VibeForm {
  text: string;
  mediaFile: File | null;
  mediaPreview: SafeUrl | null;
  interest: string;
  goal: string;
  tags: string;
  visibility: 'PUBLIC' | 'PRIVATE';
}

@Component({
  selector: 'app-make-vibe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './makevibecomponent.html',
  styleUrl: './makevibecomponent.scss'
})
export class Makevibecomponent {

  showForm = false;
  form: VibeForm = {
    text: '',
    mediaFile: null,
    mediaPreview: null,
    interest: '',
    goal: '',
    tags: '',
    visibility: 'PUBLIC'
  };

  interests = ['Music', 'Coding', 'Fitness', 'Photography', 'Travel', 'Gaming', 'Cooking', 'Art', 'Reading', 'Sports'];
  goals = ['Learn new skill', 'Find collaborators', 'Share progress', 'Get feedback', 'Build community', 'Achieve milestone'];

  constructor(private sanitizer: DomSanitizer, private http: HttpClient) {}

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        this.form.mediaFile = file;
        this.form.mediaPreview = this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(file));
      } else {
        alert('Please select an image or short video file.');
        input.value = '';
      }
    }
  }

  removeMedia(): void {
    this.form.mediaFile = null;
    this.form.mediaPreview = null;
  }

  postVibe(): void {
    if (!this.form.text.trim() && !this.form.mediaFile) {
      alert('Please write something or add media to create a vibe.');
      return;
    }

    const formData = new FormData();

    const vibePayload = {
      text: this.form.text.trim(),
      interest: this.form.interest || null,
      goal: this.form.goal || null,
      tags: this.form.tags,
      visibility: this.form.visibility
    };

    formData.append('vibe', new Blob([JSON.stringify(vibePayload)], { type: 'application/json' }));

    if (this.form.mediaFile) {
      formData.append('media', this.form.mediaFile);
    }

    this.http.post('/api/vibes/create', formData, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).subscribe({
      next: () => {
        alert('Vibe created! It will be reviewed by admins.');
        this.toggleForm();
      },
      error: (err) => {
        alert('Error: ' + (err.error?.message || 'Failed to create vibe'));
      }
    });
  }

  private resetForm(): void {
    this.form = {
      text: '',
      mediaFile: null,
      mediaPreview: null,
      interest: '',
      goal: '',
      tags: '',
      visibility: 'PUBLIC'
    };
  }

  get charCount(): number {
    return this.form.text.length;
  }

  get isPostDisabled(): boolean {
    return this.charCount === 0 && !this.form.mediaFile;
  }
}