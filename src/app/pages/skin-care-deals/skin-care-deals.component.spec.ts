import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkinCareDealsComponent } from './skin-care-deals.component';

describe('SkinCareDealsComponent', () => {
  let component: SkinCareDealsComponent;
  let fixture: ComponentFixture<SkinCareDealsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkinCareDealsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkinCareDealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
