import { Component, ViewEncapsulation, signal } from '@angular/core';
import { HomePageComponent, PageLink } from './components/home-page/home-page';
import { LoginPageComponent } from './components/login-page/login-page';
import { RegistrationPageComponent } from './components/registration-page/registration-page';

type MenuItem = {
  label: string;
  href: string;
  page?: Page;
  active?: boolean;
};

type Page = 'home' | 'login' | 'registration';

@Component({
  selector: 'app-root',
  imports: [HomePageComponent, LoginPageComponent, RegistrationPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None,
})
export class App {
  protected readonly isMenuOpen = signal(false);
  protected readonly currentPage = signal<Page>('home');

  protected readonly menuItems: MenuItem[] = [
    { label: 'หน้าแรก', href: '#home', page: 'home', active: true },
    { label: 'เข้าสู่ระบบ', href: '#login', page: 'login' },
    { label: 'ระบบขึ้นทะเบียนนิสิตใหม่', href: '#registration', page: 'registration' },
    { label: 'ปฏิทินการศึกษา', href: '#calendar' },
    { label: 'หลักสูตรที่เปิดสอน', href: '#programs' },
    { label: 'วิชาที่เปิดสอน', href: '#subjects' },
    { label: 'ตรวจสอบวิชาก่อนลงทะเบียน', href: '#course-check' },
    { label: 'ตารางสอนอาจารย์', href: '#instructor' },
    { label: 'ตารางการใช้ห้อง', href: '#room' },
    { label: 'คู่มือตารางเรียน', href: '#manual' },
    { label: 'วิทยานิพนธ์', href: '#thesis' },
    { label: 'ตอบคำถาม', href: '#faq' },
    { label: 'แนะนำการลงทะเบียน', href: '#guide' },
    { label: 'ข้อความโต้ตอบ', href: '#messages' },
    { label: 'พิมพ์คำร้องลงทะเบียน', href: '#petition-print' },
    { label: 'สถานะยื่นจบ', href: '#graduate-status' },
    { label: 'คลิปสอนใช้ระบบ', href: '#tutorial' },
    { label: 'สอบทานรหัสผ่าน อาจารย์', href: '#password' },
    { label: 'ตรวจสอบคำร้องออนไลน์', href: '#petition-status' },
  ];

  protected toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }

  protected navigate(page: Page | PageLink): void {
    this.currentPage.set(page);
    this.isMenuOpen.set(false);
  }
}
