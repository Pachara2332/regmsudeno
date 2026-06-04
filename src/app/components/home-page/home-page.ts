import { Component, EventEmitter, Output } from '@angular/core';
import { ResourceTabsComponent } from '../resource-tabs/resource-tabs';

export type PageLink = 'login' | 'registration';

type QuickAction = {
  number: string;
  label: string;
  detail: string;
  href: string;
  page?: PageLink;
};

@Component({
  selector: 'app-home-page',
  imports: [ResourceTabsComponent],
  templateUrl: './home-page.html',
})
export class HomePageComponent {
  @Output() navigatePage = new EventEmitter<PageLink>();

  protected readonly quickActions: QuickAction[] = [
    { number: '01', label: 'เข้าสู่ระบบ', detail: 'สำหรับนิสิตและบุคลากร', href: '#login', page: 'login' },
    { number: '02', label: 'ขึ้นทะเบียนนิสิตใหม่', detail: 'ค้นหาข้อมูลผู้สมัคร', href: '#registration', page: 'registration' },
    { number: '03', label: 'คำร้องออนไลน์', detail: 'ส่งและติดตามผลคำร้อง', href: '#petition-status' },
    { number: '04', label: 'ตรวจสอบรายวิชา', detail: 'เช็กก่อนลงทะเบียน', href: '#course-check' },
  ];

  protected onQuickAction(action: QuickAction): void {
    if (action.page) {
      this.navigatePage.emit(action.page);
    }
  }
}
