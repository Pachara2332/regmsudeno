import { Component, signal } from '@angular/core';

type ResourceTabId = 'calendar' | 'graduation' | 'documents' | 'manuals' | 'other';

type ResourceTab = {
  id: ResourceTabId;
  label: string;
  tone: 'yellow' | 'green';
  items: string[];
};

@Component({
  selector: 'app-resource-tabs',
  imports: [],
  templateUrl: './resource-tabs.html',
})
export class ResourceTabsComponent {
  protected readonly activeTab = signal<ResourceTabId>('calendar');

  protected readonly tabs: ResourceTab[] = [
    {
      id: 'calendar',
      label: 'ปฏิทิน',
      tone: 'yellow',
      items: [
        'ปฏิทินการศึกษา 2569 (ฉบับย่อ)',
        'ปฏิทินการศึกษา 2569 (ฉบับเต็ม)',
        'Academic Calendar 2026',
        'Calendar 2026 (Chinese version)',
        'Academic Calendar 2025',
        'Calendar 2025 (Chinese version)',
        'ปฏิทินการศึกษา 2568 (ฉบับย่อ)',
        'ปฏิทินการศึกษา 2568 (ฉบับเต็ม)',
      ],
    },
    {
      id: 'graduation',
      label: 'การสำเร็จการศึกษา',
      tone: 'green',
      items: [
        'แนวปฏิบัติการขอเลื่อนรับปริญญา',
        'แนวปฏิบัติเกี่ยวกับ การสำเร็จการศึกษา',
        'ปฏิทินการเสนออนุมัติการสำเร็จการศึกษาและอนุมัติปริญญา',
      ],
    },
    {
      id: 'documents',
      label: 'เอกสารทางการศึกษา',
      tone: 'yellow',
      items: [
        'แนวปฏิบัติการให้บริการเอกสารสำคัญทางการศึกษา',
        'วันรับเอกสารสำคัญ(ฉบับจบ)',
        '领取毕业证书日期',
        'ขั้นตอนการขอใบแสดงผลการศึกษาแบบดิจิทัล',
        'กำหนดการขออนุมัติผลรายชื่อผู้สำเร็จการศึกษา ปีการศึกษา 2567 ประจำเดือน กรกฎาคม 2568',
      ],
    },
    {
      id: 'manuals',
      label: 'คู่มือการใช้งานระบบ',
      tone: 'yellow',
      items: ['การขอเอกสารสำคัญทางการศึกษาออนไลน์', 'การยื่นคำร้องผ่านเครือข่าย internet'],
    },
    {
      id: 'other',
      label: 'อื่นๆ',
      tone: 'yellow',
      items: [
        'โครงสร้างหมวดวิชาศึกษาทั่วไป ( ฉบับปรับปรุง พ.ศ. 2563 )',
        'ระบบขึ้นทะเบียนนิสิตใหม่',
        'ระบบสารบรรณอิเล็กทรอนิกส์',
        'หนังสือยินยอมให้เปิดเผยข้อมูลแก่บุคคลที่สาม',
        'ระบบติดตามสถานะการตรวจสอบและเสนอหลักสูตร มหาวิทยาลัยมหาสารคาม',
        'ระบบตรวจสอบลำดับการอนุมัติคำร้องออนไลน์ มหาวิทยาลัยมหาสารคาม',
      ],
    },
  ];

  protected activeItems(): string[] {
    return this.tabs.find((tab) => tab.id === this.activeTab())?.items ?? [];
  }

  protected activeTone(): string {
    return this.tabs.find((tab) => tab.id === this.activeTab())?.tone ?? 'yellow';
  }
}
