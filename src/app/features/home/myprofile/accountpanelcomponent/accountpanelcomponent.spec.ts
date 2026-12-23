import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accountpanelcomponent } from './accountpanelcomponent';

describe('Accountpanelcomponent', () => {
  let component: Accountpanelcomponent;
  let fixture: ComponentFixture<Accountpanelcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accountpanelcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Accountpanelcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
