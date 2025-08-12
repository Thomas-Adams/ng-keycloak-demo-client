import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { SideNavLayoutComponent } from './side-nav-layout.component';

describe('SideNavLayoutComponent', () => {
  let component: SideNavLayoutComponent;
  let fixture: ComponentFixture<SideNavLayoutComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [SideNavLayoutComponent],
      imports: [
        MatButtonModule,
        MatIconModule,
        MatListModule,
        MatSidenavModule,
        MatToolbarModule,
      ]
    });
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SideNavLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
