import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface RecentChat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;     // e.g. "2h ago", "Yesterday", "14:35"
  unreadCount: number;
  isOnline?: boolean;
  isGroup?: boolean;
}

@Component({
  selector: 'app-chat-panel',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './chatpanelcomponent.html',
  styleUrl: './chatpanelcomponent.scss'
})
export class Chatpanelcomponent implements OnInit {

  recentChats: RecentChat[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      avatar: 'https://i.pravatar.cc/48?u=sarah',
      lastMessage: 'Hey, are we still meeting for the collab vibe tomorrow?',
      lastMessageTime: '14:22',
      unreadCount: 2,
      isOnline: true
    },
    {
      id: '2',
      name: 'Design Team',
      avatar: 'https://i.pravatar.cc/48?u=group1',
      lastMessage: 'New moodboard uploaded by Mike',
      lastMessageTime: 'Yesterday',
      unreadCount: 0,
      isGroup: true
    },
    {
      id: '3',
      name: 'Alex Rivera',
      avatar: 'https://i.pravatar.cc/48?u=alex',
      lastMessage: 'Just saw your new post – super inspiring!',
      lastMessageTime: '2h ago',
      unreadCount: 1,
      isOnline: false
    },
    {
      id: '4',
      name: 'Mia & Jordan',
      avatar: 'https://i.pravatar.cc/48?u=group2',
      lastMessage: 'Jordan: Can you share the playlist?',
      lastMessageTime: 'Mon',
      unreadCount: 0,
      isGroup: true
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // In real app: fetch recent chats from chat service
    // this.chatService.getRecentChats().subscribe(chats => this.recentChats = chats);
  }

  openChat(chat: RecentChat): void {
    // In real app: navigate to chat detail view with chat id
    // this.router.navigate(['/chat', chat.id]);
    
    console.log(`Opening chat with ${chat.name} (id: ${chat.id})`);
    
    // Optional: for demo you could show alert or just log
    // alert(`Opening chat: ${chat.name}`);
  }

  getLastMessagePreview(message: string): string {
    return message.length > 38 ? message.substring(0, 35) + '...' : message;
  }
}