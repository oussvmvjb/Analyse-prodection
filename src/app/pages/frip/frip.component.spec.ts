import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FripComponent } from './frip.component';

describe('FripComponent', () => {
  let component: FripComponent;
  let fixture: ComponentFixture<FripComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FripComponent]
    });
    fixture = TestBed.createComponent(FripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
