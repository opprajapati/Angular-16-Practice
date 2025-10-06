import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateFormDataComponent } from './template-form-data.component';

describe('TemplateFormDataComponent', () => {
  let component: TemplateFormDataComponent;
  let fixture: ComponentFixture<TemplateFormDataComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TemplateFormDataComponent]
    });
    fixture = TestBed.createComponent(TemplateFormDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
