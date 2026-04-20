import { Injectable, inject } from '@angular/core';
import { forkJoin, map, Observable } from 'rxjs';

import { ArticleService } from './article.service';
import { CompanyService } from './company.service';
import { ContactService } from './contact.service';
import { PaymentService } from './payment.service';
import { UserService } from './user.service';
import { VisitService } from './visit.service';

export interface DashboardOverview {
  articles: number;
  companies: number;
  visits: number;
  payments: number;
  contacts: number;
  users: number;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly articleService = inject(ArticleService);
  private readonly companyService = inject(CompanyService);
  private readonly visitService = inject(VisitService);
  private readonly paymentService = inject(PaymentService);
  private readonly contactService = inject(ContactService);
  private readonly userService = inject(UserService);

  getOverview(): Observable<DashboardOverview> {
    return forkJoin({
      articles: this.articleService.getAll({ limit: 1 }),
      companies: this.companyService.getAll({ limit: 1 }),
      visits: this.visitService.getAll({ limit: 1 }),
      payments: this.paymentService.getAll({ limit: 1 }),
      contacts: this.contactService.getAll({ limit: 1 }),
      users: this.userService.getAll({ limit: 1 })
    }).pipe(
      map((response) => ({
        articles: response.articles.total,
        companies: response.companies.total,
        visits: response.visits.total,
        payments: response.payments.total,
        contacts: response.contacts.total,
        users: response.users.total
      }))
    );
  }
}
