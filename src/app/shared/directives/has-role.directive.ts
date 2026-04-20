import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';

import { AuthService } from '../../core/auth/auth.service';

@Directive({
  selector: '[hasRole]',
  standalone: true
})
export class HasRoleDirective {
  private readonly auth = inject(AuthService);
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = inject(TemplateRef<unknown>);

  @Input() set hasRole(roles: string[]) {
    this.vcr.clear();
    if (this.auth.hasRole(roles)) {
      this.vcr.createEmbeddedView(this.tpl);
    }
  }
}
