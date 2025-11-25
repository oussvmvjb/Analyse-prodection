import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostemComponent } from './costem.component';

describe('CostemComponent', () => {
  let component: CostemComponent;
  let fixture: ComponentFixture<CostemComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CostemComponent]
    });
    fixture = TestBed.createComponent(CostemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
