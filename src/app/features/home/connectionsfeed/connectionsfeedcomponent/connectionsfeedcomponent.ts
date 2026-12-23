import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Vibe {
  user: { name: string; avatar: string };
  text: string;
  image?: string;
}

@Component({
  selector: 'app-connections-feed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './connectionsfeedcomponent.html',
  styleUrl: './connectionsfeedcomponent.scss'
})
export class Connectionsfeedcomponent {

  connectionsVibes: Vibe[] = [
    { user: { name: 'Bob', avatar: 'https://i.pravatar.cc/40?img=3' }, text: 'Just hit a new PR!', image: 'https://picsum.photos/400/300?random=2' },
    { user: { name: 'Sara', avatar: 'https://i.pravatar.cc/40?img=4' }, text: 'New project live!', image: 'https://picsum.photos/400/300?random=3' },
  ];

  like(vibe: Vibe)   { console.log('Liked connection vibe:', vibe); }
  comment(vibe: Vibe) { console.log('Comment on connection:', vibe); }
}