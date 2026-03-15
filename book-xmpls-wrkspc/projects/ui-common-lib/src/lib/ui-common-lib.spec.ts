import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiCommonLib } from './ui-common-lib';

describe('UiCommonLib', () => {
  let component: UiCommonLib;
  let fixture: ComponentFixture<UiCommonLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiCommonLib],
    }).compileComponents();

    fixture = TestBed.createComponent(UiCommonLib);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
