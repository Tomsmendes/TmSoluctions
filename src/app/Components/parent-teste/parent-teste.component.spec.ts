import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentTesteComponent } from './parent-teste.component';

describe('ParentTesteComponent', () => {
  let component: ParentTesteComponent;
  let fixture: ComponentFixture<ParentTesteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParentTesteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParentTesteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
