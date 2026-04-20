import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { roleGuard } from './core/auth/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then((m) => m.AuthLayoutComponent),
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then((m) => m.RegisterComponent) },
      { path: 'verify-email', loadComponent: () => import('./features/auth/verify-email/verify-email.component').then((m) => m.VerifyEmailComponent) },
      { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password/forgot-password.component').then((m) => m.ForgotPasswordComponent) },
      { path: 'reset-password', loadComponent: () => import('./features/auth/reset-password/reset-password.component').then((m) => m.ResetPasswordComponent) }
    ]
  },
  {
    path: 'backoffice',
    loadComponent: () => import('./layouts/dashboard-layout/dashboard-layout.component').then((m) => m.DashboardLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'articles', loadComponent: () => import('./features/articles/article-list/article-list.component').then((m) => m.ArticleListComponent) },
      { path: 'articles/new', loadComponent: () => import('./features/articles/article-form/article-form.component').then((m) => m.ArticleFormComponent) },
      { path: 'articles/:id', loadComponent: () => import('./features/articles/article-detail/article-detail.component').then((m) => m.ArticleDetailComponent) },
      { path: 'articles/:id/edit', loadComponent: () => import('./features/articles/article-form/article-form.component').then((m) => m.ArticleFormComponent) },
      { path: 'companies', loadComponent: () => import('./features/companies/company-list/company-list.component').then((m) => m.CompanyListComponent) },
      { path: 'companies/new', loadComponent: () => import('./features/companies/company-form/company-form.component').then((m) => m.CompanyFormComponent) },
      { path: 'companies/:id', loadComponent: () => import('./features/companies/company-detail/company-detail.component').then((m) => m.CompanyDetailComponent) },
      { path: 'companies/:id/edit', loadComponent: () => import('./features/companies/company-form/company-form.component').then((m) => m.CompanyFormComponent) },
      { path: 'visits', loadComponent: () => import('./features/visits/visit-list/visit-list.component').then((m) => m.VisitListComponent) },
      { path: 'visits/calendar', loadComponent: () => import('./features/visits/visit-calendar/visit-calendar.component').then((m) => m.VisitCalendarComponent) },
      { path: 'comments', loadComponent: () => import('./features/comments/comment-list/comment-list.component').then((m) => m.CommentListComponent) },
      { path: 'payments', loadComponent: () => import('./features/payments/payment-list/payment-list.component').then((m) => m.PaymentListComponent) },
      { path: 'payments/:id', loadComponent: () => import('./features/payments/payment-detail/payment-detail.component').then((m) => m.PaymentDetailComponent) },
      { path: 'subscriptions', loadComponent: () => import('./features/subscriptions/subscription-list/subscription-list.component').then((m) => m.SubscriptionListComponent) },
      { path: 'contacts', loadComponent: () => import('./features/contacts/contact-list/contact-list.component').then((m) => m.ContactListComponent) },
      { path: 'faqs', loadComponent: () => import('./features/faqs/faq-list/faq-list.component').then((m) => m.FaqListComponent) },
      { path: 'reports', loadComponent: () => import('./features/reports/reports.component').then((m) => m.ReportsComponent) },
      { path: 'profile', loadComponent: () => import('./features/profile/profile.component').then((m) => m.ProfileComponent) },
      { path: 'users', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/users/user-list/user-list.component').then((m) => m.UserListComponent) },
      { path: 'users/:id', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/users/user-detail/user-detail.component').then((m) => m.UserDetailComponent) },
      { path: 'categories', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/categories/category-list/category-list.component').then((m) => m.CategoryListComponent) },
      { path: 'categories/new', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/categories/category-form/category-form.component').then((m) => m.CategoryFormComponent) },
      { path: 'categories/:id/edit', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/categories/category-form/category-form.component').then((m) => m.CategoryFormComponent) },
      { path: 'features-config', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/features-config/feature-group-list/feature-group-list.component').then((m) => m.FeatureGroupListComponent) },
      { path: 'features-config/features', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/features-config/feature-list/feature-list.component').then((m) => m.FeatureListComponent) },
      { path: 'locations', canActivate: [roleGuard], data: { roles: ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN'] }, loadComponent: () => import('./features/locations/location-management/location-management.component').then((m) => m.LocationManagementComponent) }
    ]
  },
  { path: '**', redirectTo: '/backoffice' }
];
