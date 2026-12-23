import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Connectionsfeedcomponent } from './connectionsfeedcomponent';

describe('Connectionsfeedcomponent', () => {
  let component: Connectionsfeedcomponent;
  let fixture: ComponentFixture<Connectionsfeedcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Connectionsfeedcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Connectionsfeedcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
