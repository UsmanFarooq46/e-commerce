import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HairCareDealsComponent } from './hair-care-deals.component';

describe('HairCareDealsComponent', () => {
  let component: HairCareDealsComponent;
  let fixture: ComponentFixture<HairCareDealsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HairCareDealsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HairCareDealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
