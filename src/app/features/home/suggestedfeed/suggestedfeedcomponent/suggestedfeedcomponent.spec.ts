import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Suggestedfeedcomponent } from './suggestedfeedcomponent';

describe('Suggestedfeedcomponent', () => {
  let component: Suggestedfeedcomponent;
  let fixture: ComponentFixture<Suggestedfeedcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Suggestedfeedcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Suggestedfeedcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
