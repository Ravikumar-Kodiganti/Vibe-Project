// features/home/home.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Suggestedfeedcomponent } from '../../suggestedfeed/suggestedfeedcomponent/suggestedfeedcomponent';
import { Chatpanelcomponent } from '../../chat/chatpanelcomponent/chatpanelcomponent';
import { Connectionsfeedcomponent } from '../../connectionsfeed/connectionsfeedcomponent/connectionsfeedcomponent';
import { Makevibecomponent } from '../../makeavibe/makevibecomponent/makevibecomponent';
import { Accountpanelcomponent } from '../../myprofile/accountpanelcomponent/accountpanelcomponent';
import { Searchfilterpanelcomponent } from '../../search/searchfilterpanelcomponent/searchfilterpanelcomponent';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    Suggestedfeedcomponent,
    Connectionsfeedcomponent,
    Searchfilterpanelcomponent,
    Accountpanelcomponent,
    Chatpanelcomponent,
    Makevibecomponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {

  activeFeed: 'suggested' | 'connections' = 'connections';

  switchFeed(type: 'suggested' | 'connections'): void {
    this.activeFeed = type;
  }
}