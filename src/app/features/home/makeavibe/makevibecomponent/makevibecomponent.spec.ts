import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Makevibecomponent } from './makevibecomponent';

describe('Makevibecomponent', () => {
  let component: Makevibecomponent;
  let fixture: ComponentFixture<Makevibecomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Makevibecomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Makevibecomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
