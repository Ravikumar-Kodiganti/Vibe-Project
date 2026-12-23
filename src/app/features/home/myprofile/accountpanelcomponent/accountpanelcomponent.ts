import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

interface UserProfile {
  avatarUrl: string;
  name: string;
  username: string;
  bio: string;
  location?: string;
  vibesCount: number;
  connectionsCount: number;
  interests: string[];           // shown as tags/chips
  joinedDate: string;            // e.g. "Joined March 2025"
}

@Component({
  selector: 'app-account-panel',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './accountpanelcomponent.html',
  styleUrl: './accountpanelcomponent.scss'
})
export class Accountpanelcomponent {

  // This would normally come from an auth/user service
  user: UserProfile = {
    avatarUrl: 'https://i.pravatar.cc/96?u=ravi',
    name: 'Ravi Kumar',
    username: '@chinturavik',
    bio: 'Building connections through shared vibes • Music • Code • Growth',
    location: 'United States',
    vibesCount: 47,
    connectionsCount: 132,
    interests: ['Music', 'Coding', 'Fitness', 'Photography', 'Travel'],
    joinedDate: 'Joined March 2025'
  };

  constructor(private router: Router) {}

  editProfile(): void {
    // In real app: navigate to full profile edit page
    this.router.navigate(['/profile/edit']);
    // or open modal
  }

  editInterests(): void {
    // Could open interests/goals selection modal or page
    this.router.navigate(['/profile/interests']);
  }

  viewMyVibes(): void {
    // Navigate to user's own posts/feed
    this.router.navigate(['/my-vibes']);
  }

  openSettings(): void {
    this.router.navigate(['/settings']);
  }
}