import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chatpanelcomponent } from './chatpanelcomponent';

describe('Chatpanelcomponent', () => {
  let component: Chatpanelcomponent;
  let fixture: ComponentFixture<Chatpanelcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chatpanelcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chatpanelcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
