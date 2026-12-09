import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MytranslateService } from '../../../core/services/mytranslate.service';

@Component({
  selector: 'app-btn-lang',
  imports: [],
  templateUrl: './btn-lang.component.html',
  styleUrl: './btn-lang.component.css',
})
export class BtnLangComponent {
  readonly translateService = inject(TranslateService);
  private readonly mytranslateService = inject(MytranslateService);
  changeLangOption(lang: string): void {
    this.translateService.use(lang);
    localStorage.setItem('lang', lang);
    this.mytranslateService.changeLang();
  }
}
