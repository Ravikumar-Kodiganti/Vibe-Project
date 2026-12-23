import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Vibe {
  user: { name: string; avatar: string };
  text: string;
  image?: string;
  commonInterests: number;
}

@Component({
  selector: 'app-suggested-feed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './suggestedfeedcomponent.html',
  styleUrl: './suggestedfeedcomponent.scss'
})
export class Suggestedfeedcomponent {

  suggestedVibes: Vibe[] = [
    { user: { name: 'Alice', avatar: 'https://i.pravatar.cc/40?img=1' }, text: 'Loving this new track!', commonInterests: 3, image: 'https://picsum.photos/400/300?random=1' },
    { user: { name: 'Emma', avatar: 'https://i.pravatar.cc/40?img=2' }, text: 'Looking for coding buddies!', commonInterests: 5 },
    // add more dummy or fetch from service
  ];

  like(vibe: Vibe)   { console.log('Liked:', vibe); }
  comment(vibe: Vibe) { console.log('Comment on:', vibe); }
  connect(vibe: Vibe) { console.log('Connect request to:', vibe.user.name); }
}