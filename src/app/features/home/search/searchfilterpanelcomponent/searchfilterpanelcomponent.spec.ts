import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Searchfilterpanelcomponent } from './searchfilterpanelcomponent';

describe('Searchfilterpanelcomponent', () => {
  let component: Searchfilterpanelcomponent;
  let fixture: ComponentFixture<Searchfilterpanelcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Searchfilterpanelcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Searchfilterpanelcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
