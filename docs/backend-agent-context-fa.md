# کانتکست پیاده‌سازی بک‌اند درمارین

این سند را به‌عنوان دستور کار اصلی برای پیاده‌سازی بک‌اند و اتصال آن به فرانت پروژه استفاده کن. هدف، ساخت API آزمایشی یا چند endpoint مستقل نیست؛ باید جریان کامل رزرو نوبت در سایت عمومی و مدیریت کلینیک در پنل ادمین با Spring Boot و PostgreSQL پیاده‌سازی شود.

## مأموریت

در مخزن فعلی درمارین، بک‌اندی با Spring Boot و PostgreSQL بساز که:

- کاتالوگ واحد خدمات و متخصصان را به سایت و پنل ادمین ارائه دهد.
- ظرفیت واقعی هر متخصص را از برنامه کاری، تعطیلی‌ها، مرخصی‌ها، بازه‌های مسدودشده و نوبت‌های فعال محاسبه کند.
- درخواست رزرو سایت را به‌صورت اتمیک ثبت کند، کد پیگیری بدهد و از رزرو هم‌زمان جلوگیری کند.
- صفحات `/admin` را با API واقعی، احراز هویت و مجوزهای سمت سرور تغذیه کند.
- مشتریان، نوبت‌ها، خدمات، متخصصان، برنامه کاری، پرداخت‌های ثبت‌شده، اعلان‌ها، گزارش‌ها و تنظیمات را مدیریت کند.
- تغییرات دیتابیس را نسخه‌بندی کند، خطاهای قابل‌فهم بدهد، مستندات OpenAPI داشته باشد و با تست‌های خودکار پوشش داده شود.

## قواعد کار برای Agent

1. پیش از تغییر، ساختار مخزن، فرانت‌اند، مسیرهای React Router، `package.json`، مدل‌های `src/types/admin.ts`، `src/components/booking/`، داده‌های خدمات و متخصصان، repository دمو و این سند را بررسی کن. فایل و API موجود را دوباره نساز.
2. ابتدا وضعیت واقعی Git و فایل‌های موجود را بررسی کن. تغییرات کاربر را حفظ کن و فایل موجود را بی‌دلیل جایگزین نکن.
3. فرض نکن مشخصات واقعی کلینیک، قیمت‌ها، ساعات حضور، نشانی، شماره تماس، نام متخصص یا سیاست لغو از داده‌های دمو قابل استنتاج است. مقادیر واقعی نامعلوم باید `null` یا «تنظیم‌نشده» باشند؛ داده seed فقط در پروفایل توسعه و با برچسب Demo مجاز است.
4. از نسخه‌های فعلی و سازگار Java، Spring Boot و PostgreSQL استفاده کن. نسخه دقیق را با مستندات رسمی و محیط پروژه تعیین و در README ثبت کن؛ نسخه حدسی یا ناسازگار انتخاب نکن.
5. عملیات نوشتن، قواعد ظرفیت و مجوزها باید سمت سرور enforce شوند. اعتبارسنجی React فقط برای تجربه کاربر است.
6. تا وقتی درگاه، پیامک یا ایمیل واقعی انتخاب و پیکربندی نشده، درخواست بیرونی ارسال نکن و پرداخت واقعی را ادعا نکن. adapterهای غیرفعال یا mock را صریح برچسب بزن.
7. اگر مقدار کسب‌وکاری واقعی در دسترس نیست، مسیر پیاده‌سازی را با تنظیم خالی ادامه بده و در انتها فهرست مقادیر لازم برای راه‌اندازی واقعی را مستند کن؛ برای آن‌ها مقدار ساختگی قرار نده.
8. پایان کار باید شامل اجرای migration، اتصال فرانت، راهنمای اجرای محلی، مستندات endpointها و تست‌های قابل تکرار باشد؛ صرفاً تولید اسکلت یا فایل‌های نمونه پایان کار نیست.

## وضعیت فرانت‌اندی که باید به آن متصل شوی

پروژه فعلی یک SPA با React، TypeScript، Vite، React Router 7 و کامپوننت‌های RTL وایب‌فارسی است. کد ادمین در `src/features/admin/` شکسته شده و پوسته آن در `src/components/admin/AdminLayout.tsx` قرار دارد. زبان نمایش فارسی و تاریخ تقویم شمسی است؛ API باید تاریخ‌زمان استاندارد ISO 8601 با offset یا UTC برگرداند و تبدیل شمسی در لایه نمایش انجام شود.

### مسیرهای عمومی

- `/` صفحه اصلی
- `/services` کاتالوگ خدمات
- `/specialists` معرفی متخصصان
- `/booking` رزرو سه‌مرحله‌ای: خدمت، متخصص و زمان، اطلاعات مراجعه‌کننده
- `/contact` فرم پیام ارتباط با کلینیک

### مسیرهای مدیریت

- `/admin` داشبورد و نمای روز
- `/admin/appointments` جست‌وجو، فیلتر، ثبت و تغییر وضعیت نوبت
- `/admin/customers` پرونده و تاریخچه مراجعه مشتری
- `/admin/specialists` اعضای تیم و خدمات قابل ارائه
- `/admin/services` خدمات، دسته‌بندی، مدت، تعرفه و رزرو آنلاین
- `/admin/calendar` نمای هفتگی/روزانه و نوبت‌ها
- `/admin/reports` شمارش نوبت، لغو، عدم مراجعه، خدمات و پرداخت ثبت‌شده
- `/admin/finance` سوابق پرداخت دمو
- `/admin/notifications` اعلان‌های داخلی و خوانده‌شده‌ها
- `/admin/settings` ساعات کار، روز تعطیل، قوانین لغو و رزرو آنلاین

### ناهماهنگی‌های فعلی فرانت که باید در اتصال برطرف شوند

- `src/components/services/services-data.ts` منبع ثابت کاتالوگ سایت است و مقدارهای `from` و `to` آن صفر هستند. این مقدارها تعرفه واقعی نیستند؛ آن را با داده `GET /public/services` جایگزین کن و تعرفه نامعلوم را به شکل «پس از مشاوره» نمایش بده، نه «۰ تومان».
- `src/components/specialists/specialists-data.ts` در حال حاضر `SPECIALISTS` خالی دارد، در حالی که مدل نمایشی آن فیلدهایی مانند `specialties`، `experience`، `days` و `photo` دارد. این موارد را از API و schedule عمومی map کن. آیکون Lucide باید در فرانت بر اساس category map شود؛ از سرور نام component یا کد اجرایی نپذیر.
- `src/components/booking/BookingScheduleStep.tsx` مدت نوبت را ثابت `45` دقیقه می‌فرستد/نمایش می‌دهد، ساعت‌ها را از `BOOKING_HOURS` می‌گیرد و `busy={() => []}` است. انتخاب‌گر باید از availability API پر شود و مدت هر خدمت از snapshot خدمت بیاید.
- `src/pages/Booking.tsx` قرارداد `onSubmitBooking` را دارد، اما در `src/App.tsx` فعلاً پاسخ ساختگی با tracking code خالی داده می‌شود. اتصال واقعی باید خطا، کد پیگیری و وضعیت ثبت را به این جریان وصل کند.
- `src/components/contact/ContactForm.tsx` ارسال واقعی ندارد. endpoint ثبت پیام عمومی را پیاده‌سازی کن و وضعیت موفقیت/خطا را واقعی به پاسخ API وصل کن.
- `src/features/admin/` اکنون از `adminRepository` و localStorage دمو استفاده می‌کند. قرارداد repository را نگه دار یا API adapter سازگار بساز تا تغییر منبع داده، UI را از نو نکند. انتخاب Mock/API باید فقط یک نقطه پیکربندی روشن داشته باشد.
- Dashboard و گزارش، پرداخت را فقط در صورت وجود payment model نشان می‌دهند. درآمد را از جمع Paymentهای ثبت‌شده محاسبه کن؛ از تعرفه نوبت به‌عنوان درآمد وصول‌شده استفاده نکن.

## معماری پیشنهادی

اگر در مخزن backend موجود نیست، backend را در پوشه‌ای مستقل مثل `backend/` بساز و ساختار package لایه‌ای/feature-oriented داشته باش:

```text
backend/
  src/main/java/.../dermarin/
    config/           # CORS، OpenAPI، clock، تنظیمات
    security/         # احراز هویت، کاربران، نقش‌ها و مجوزها
    shared/           # Problem Details، pagination، شناسه و زمان
    catalog/          # Service و Specialist و endpointهای عمومی
    availability/     # ساعات کاری، استثناها، محاسبه slot
    booking/          # Customer، Appointment، History، جریان عمومی رزرو
    payments/         # Paymentهای ثبت‌شده، بدون درگاه واقعی
    notifications/    # اعلان داخلی
    clinic/           # Clinic و تنظیمات
    reports/          # projection و queryهای گزارش
    contact/          # پیام تماس عمومی
    audit/            # ثبت رخدادهای مدیریتی
  src/main/resources/
    db/migration/     # Flyway migrations
    application.yml
  src/test/java/...
  compose.yaml
  .env.example
```

از Controller نازک، DTO مجزا، validation، serviceهای تراکنشی و repositoryهای persistence استفاده کن. Entity JPA را مستقیم از controller برنگردان. migration ابزار اصلی ساخت/تغییر schema باشد و `ddl-auto` در محیط production روی `validate` یا `none` بماند. برای queryهای داشبورد و availability، projection/query اختصاصی به‌کار ببر تا N+1 و خواندن تمام جدول‌ها رخ ندهد.

حداقل serviceهای دامنه را به مسئولیت‌های روشن تقسیم کن: `ServiceCatalogService` و `SpecialistService` برای کاتالوگ و رابطه خدمات، `AvailabilityService` برای slotهای عمومی/ادمین، `BookingService` برای ثبت و پیگیری عمومی به‌صورت transaction، `AppointmentManagementService` برای CRUD و transitionهای ادمین، `CustomerService` برای پرونده و تاریخچه، `ClinicSettingsService` برای قواعد رزرو، `CalendarService` برای ساعات/استثناها، `PaymentService` برای ثبت و جمع‌بندی پرداخت، `NotificationService` برای اعلان داخلی، `ReportService` برای summary و گزارش‌ها، `ContactMessageService` برای فرم تماس، `AuthService` برای session و نقش و `AuditService` برای رخدادهای مدیریتی. منطق overlap و ساخت بازه خالی را در `AvailabilityService` نگه دار؛ آن را در controllerها یا dashboard تکرار نکن.

## مدل دامنه و Entityها

نام نهایی کلاس‌ها می‌تواند با کد موجود هماهنگ شود، اما رابطه‌ها، snapshotها و قواعد زیر باید حفظ شوند.

### ۱. Clinic و ClinicSettings

تنظیمات یک کلینیک را نگه دارد: نام، تلفن، نشانی، timezone (پیش‌فرض قابل تنظیم `Asia/Tehran`)، ساعت و روزهای فعالیت، تعطیلی‌های کلینیک، مدت slot، حداقل فاصله تا زمان رزرو، حداکثر روزهای آینده، فعال بودن رزرو آنلاین و policy لغو. اطلاعات تماس/نشانی واقعی تا زمان تأیید مدیر خالی بماند. اگر ساختار چندکلینیکی در آینده محتمل است، FK کلینیک را از ابتدا روی entityهای دامنه قرار بده؛ در غیر این صورت single-clinic را در schema ساده و صریح نگه دار.

### ۲. Service

فیلدهای اصلی: `id`، `name`، `category`، `description`، `durationMinutes`، `priceToman` nullable، `isActive`، `onlineBookingEnabled`، زمان ایجاد/ویرایش و در صورت نیاز `archivedAt`. categoryهای فرانت `skin`، `scalp` و `podology` هستند؛ categoryهای نمایشی دیگر را در صورت نیاز در mapping نگه دار. مبلغ را عدد صحیح با واحد مشخص ذخیره کن (پیشنهاد: `priceToman` عدد صحیح nullable چون فرانت تومان نمایش می‌دهد). مقدار null یعنی پس از مشاوره/نامشخص؛ صفر را به‌عنوان «بدون تعرفه» تفسیر نکن مگر تصمیم محصول صریحی وجود داشته باشد. حذف خدمت استفاده‌شده در سوابق را hard-delete نکن؛ غیرفعال/آرشیو کن.

### ۳. Specialist و رابطه ServiceSpecialist

متخصص شامل نام نمایشی، عنوان شغلی، معرفی، تصویر/مسیر asset، تخصص‌ها، وضعیت فعال، زمان‌های ایجاد/ویرایش و در صورت نیاز حساب کاربری مرتبط است. رابطه خدمات many-to-many از جدول واسط باشد؛ از نگهداری دو فهرست ID ناسازگار در Service و Specialist پرهیز کن. فرانت ممکن است روزهای حضور را لازم داشته باشد؛ آن‌ها را از ساعات کاری متخصص استخراج کن، نه یک رشته‌ی مستقل.

### ۴. WorkingHours و CalendarException

- ساعت کاری کلینیک و متخصص را با weekday و یک یا چند بازه محلی `startTime`/`endTime` ذخیره کن.
- exception تاریخ‌دار برای تعطیلی، مرخصی، بازه مسدودشده و ساعات ویژه داشته باشد؛ نوع exception، بازه شروع/پایان و توضیح را مشخص کند.
- روز تعطیل یا بازه خارج از ساعت کاری slot قابل رزرو تولید نکند.
- قواعد محاسبه availability را فقط در یک سرویس دامنه پیاده کن و بین API رزرو و تقویم ادمین مشترک استفاده کن.

### ۵. Customer

فیلدها: UUID، نام، نام خانوادگی، موبایل canonical، email اختیاری، یادداشت داخلی، timestamps و در صورت نیاز `archivedAt`. موبایل را قبل از ذخیره با ارقام فارسی/عربی normalize کن و uniqueness را با index دیتابیس enforce کن. search پنل بر اساس نام و موبایل باشد. از بازگرداندن یادداشت داخلی یا email به endpoint عمومی اجتناب کن.

### ۶. Appointment و AppointmentStatusHistory

فیلدها: UUID، customer، service، specialist، `startAt` و `endAt` از نوع timezone-aware، status، `durationMinutesSnapshot`، `priceTomanSnapshot` nullable، توضیح مشتری، یادداشت داخلی، علت لغو، منبع ثبت (`ONLINE`/`ADMIN`)، کد پیگیری امن، `holdExpiresAt` برای رزرو تأییدنشده، timestamps، `version` برای optimistic locking و تاریخچه وضعیت.

وضعیت‌های دامنه هم‌راستا با فرانت: `PENDING`، `CONFIRMED`، `COMPLETED`، `CANCELLED`، `NO_SHOW`. وضعیت انقضای hold را به‌صورت `EXPIRED` یا سازوکار معادل پیاده و به فرانت معرفی کن؛ نوبت pending منقضی نباید برای همیشه ظرفیت را قفل کند. هر تغییر وضعیت یک `AppointmentStatusHistory` غیرقابل‌ویرایش با وضعیت قبل/بعد، زمان، علت، actor و source بسازد. snapshot مدت و قیمت، تاریخچه را از تغییر بعدی کاتالوگ مستقل نگه دارد.

### ۷. Payment

رکوردهای پرداخت جداگانه با FK نوبت، `amountToman`، `method`، status، زمان پرداخت/ثبت و actor داشته باشند؛ امکان چند پرداخت برای یک نوبت را پشتیبانی کن. statusهای فعلی front: `UNPAID`، `PARTIALLY_PAID`، `PAID`، `REFUNDED`؛ در صورت نیاز به رکورد transaction مجزا، refund و adjustment را traceable کن. در نسخه اول، فقط ثبت دستیِ پرداخت ادعایی/آفلاین در پنل مجاز است؛ هیچ درگاه یا پول واقعی وصل نکن. پرداخت فقط بر اساس رکورد Payment گزارش شود.

### ۸. AdminUser و نقش‌ها

حساب ادمین/پذیرش با credential امن و نقش حداقلی داشته باش. حداقل نقش‌های `ADMIN` و `RECEPTIONIST` و در صورت نیاز `SPECIALIST` را تعریف کن. `SPECIALIST` فقط داده مجاز خودش را ببیند. هیچ secret، password hash یا token به response برنگردد.

### ۹. Notification

اعلان داخلی برای ایجاد نوبت، درخواست pending، تغییر ساعت، لغو، تأیید، مراجعه امروز و exceptionهای مهم بساز. فیلد readAt به‌جای boolean کافی است؛ گیرنده/نقش، نوع رخداد، عنوان، متن، entity reference و timestamp را ذخیره کن. SMS/email به adapter مجزا واگذار و در نبود provider فقط log/dev adapter غیرفعال استفاده کن.

### ۱۰. ContactMessage و AuditEvent

ContactMessage برای فرم عمومی با نام، موبایل، متن، زمان، status رسیدگی و rate limit. AuditEvent برای تغییرات مدیریتی حساس مثل تغییر تعرفه، برنامه کاری، تنظیمات، status نوبت و ثبت پرداخت؛ محتوای حساس غیرضروری را log نکن.

## DTOها

Entity را مستقیم serialize نکن. حداقل DTOهای زیر را بساز و Bean Validation را روی requestها اعمال کن:

- عمومی: `PublicServiceResponse`، `PublicSpecialistResponse`، `PublicClinicSettingsResponse`، `AvailabilityQuery/Response`، `AvailableSlotResponse`، `CreatePublicBookingRequest`، `PublicBookingResponse`، `PublicBookingLookupResponse`، `CreateContactMessageRequest`.
- رزرو: ورودی شامل `serviceId`، `specialistId`، `startAt` با offset، `customer.firstName`، `lastName`، `mobile`، email اختیاری و `customerNote`؛ هرگز `endAt` یا قیمت مورد اعتماد کاربر را نپذیر. سرور مدت/قیمت را از Service در همان transaction بخواند و پایان را محاسبه کند.
- ادمین: `Create/UpdateServiceRequest`، `ServiceAdminResponse`، `Create/UpdateSpecialistRequest`، `SpecialistAdminResponse`، `UpdateSpecialistScheduleRequest`، `Create/UpdateCustomerRequest`، `CustomerListItemResponse`، `CustomerProfileResponse`.
- Appointment: `CreateAdminAppointmentRequest`، `UpdateAppointmentRequest`، `ChangeAppointmentStatusRequest` با علت اختیاری/الزامی بر اساس policy، `AppointmentListItemResponse`، `AppointmentDetailResponse`، `AppointmentStatusHistoryResponse`.
- تقویم/تنظیمات: `CreateCalendarExceptionRequest`، `ClinicSettingsResponse/UpdateClinicSettingsRequest`.
- مالی/اعلان/گزارش: `RecordManualPaymentRequest`، `PaymentResponse`، `NotificationResponse`، `MarkNotificationReadRequest`، `DashboardSummaryResponse` و `ReportResponse`.
- احراز هویت: `LoginRequest`، `Session/UserResponse`، و endpointهای logout/refresh بر اساس روش session انتخاب‌شده.

Requestها باید حداقل طول/حداکثر طول، فرمت موبایل، enum معتبر، تاریخ آینده، تعداد/مبلغ مثبت، پایان بعد از شروع و محدودیت متن را validate کنند. خطاها نباید stack trace یا جزئیات دیتابیس را افشا کنند.

## قرارداد API پیشنهادی

همه مسیرها زیر `/api/v1` باشند. OpenAPI را منبع مستندات نهایی قرار بده. Response موفق یک ساختار پایدار و خطاها `application/problem+json` سازگار با RFC 9457 یا قالب Problem Details استاندارد داشته باشند. در صورت انتخاب envelope pagination، آن را یکسان در همه listها اعمال کن.

### عمومی و سایت

| Method | مسیر | کاربرد |
|---|---|---|
| `GET` | `/public/clinic` | تنظیمات قابل‌نمایش، timezone، سیاست و امکان رزرو |
| `GET` | `/public/services` | خدمات فعال و قابل‌نمایش؛ filter category و pagination اختیاری |
| `GET` | `/public/services/{serviceId}` | جزئیات یک خدمت |
| `GET` | `/public/specialists?serviceId=` | متخصصان فعال و مجاز برای خدمت انتخابی |
| `GET` | `/public/specialists/{specialistId}` | پروفایل عمومی و روزهای حضور |
| `GET` | `/public/availability?serviceId=&specialistId=&from=&to=` | slotهای آزاد محاسبه‌شده؛ بازه محدود (مثلاً حداکثر ۳۱ روز) |
| `POST` | `/public/bookings` | ثبت درخواست نوبت با مشتری؛ status اولیه `PENDING` و پاسخ tracking code |
| `GET` | `/public/bookings/{trackingCode}` | پیگیری محدود، بدون افشای یادداشت داخلی یا اطلاعات کامل مشتری |
| `POST` | `/public/bookings/{trackingCode}/cancel` | لغو درخواست از راه کد پیگیری امن، در محدوده policy |
| `POST` | `/public/contact-messages` | ثبت فرم تماس |

برای POST رزرو، `Idempotency-Key` را پشتیبانی کن تا double-click/retry رزرو تکراری نسازد. کد پیگیری باید تصادفی و غیرقابل حدس باشد؛ بهتر است فقط hash آن در DB ذخیره شود. lookup عمومی rate limit داشته باشد و از حدس کد برای کشف وجود مشتری جلوگیری کند.

### پنل ادمین

همه مسیرهای زیر session معتبر و permission سمت سرور بخواهند؛ به پنهان‌کردن route در فرانت اعتماد نکن.

| حوزه | مسیرهای حداقلی |
|---|---|
| Auth | `POST /admin/auth/login`، `POST /admin/auth/logout`، `GET /admin/auth/me`؛ refresh فقط در صورت نیاز session design |
| Dashboard | `GET /admin/dashboard?from=&to=`؛ آمار از query دیتابیس، درآمد از پرداخت‌ها، upcoming appointments و activity |
| Appointments | `GET/POST /admin/appointments`، `GET/PATCH/DELETE /admin/appointments/{id}`، `POST /admin/appointments/{id}/status` |
| Customers | `GET/POST /admin/customers`، `GET/PATCH /admin/customers/{id}`، `GET /admin/customers/{id}/appointments`؛ archive به‌جای حذف سوابق‌دار |
| Services | `GET/POST /admin/services`، `GET/PATCH /admin/services/{id}`، `DELETE` فقط به‌شکل archive امن |
| Specialists | `GET/POST /admin/specialists`، `GET/PATCH /admin/specialists/{id}`، تغییر خدمات، فعال‌سازی، schedule و appointmentهای مرتبط |
| Calendar | `GET /admin/calendar?from=&to=&specialistId=`، CRUD برای ساعات کاری/exceptionها، ساخت و حذف بازه مسدودشده |
| Reports | `GET /admin/reports/summary` و `GET /admin/reports/services` با `from/to` و فیلترهای موجود |
| Finance | `GET /admin/payments`، `POST /admin/appointments/{id}/payments` برای ثبت دستی با actor و method؛ بدون gateway |
| Notifications | `GET /admin/notifications?unread=`، `PATCH /admin/notifications/{id}/read`، `POST /admin/notifications/read-all` |
| Settings | `GET/PATCH /admin/settings` و CRUD تعطیلات/ساعات کاری |
| Audit | `GET /admin/audit-events` فقط برای نقش مجاز |

برای endpointهای list، فیلترهای فرانت مانند `q`، `status`، `serviceId`، `specialistId`، `from`، `to`، `page` و `size` را پشتیبانی کن. sorting را whitelist کن و pagination را محدود کن.

### قالب خطا

از status code معنادار استفاده کن: `400` validation، `401` بدون session، `403` مجوز ناکافی، `404` مورد پیدا نشد، `409` تداخل slot/موبایل تکراری/version conflict، `422` قاعده کسب‌وکار در صورت استفاده، `429` rate limit. نمونه بدنه:

```json
{
  "type": "about:blank",
  "title": "بازه زمانی دیگر در دسترس نیست",
  "status": 409,
  "detail": "لطفاً زمان دیگری انتخاب کنید.",
  "code": "SLOT_UNAVAILABLE",
  "fieldErrors": [],
  "traceId": "..."
}
```

## قواعد حیاتی رزرو و زمان‌بندی

1. availability فقط با service فعال و `onlineBookingEnabled`، specialist فعال و رابطه مجاز آن دو محاسبه شود.
2. مدت slot از duration خدمت و زمان پایان فقط روی سرور محاسبه شود. قیمت و duration لحظه رزرو در Appointment snapshot شوند.
3. slot در timezone کلینیک محاسبه شود؛ در wire format زمان offsetدار/UTC روشن باشد. زمان شمسی فقط برای UI است.
4. بازه appointment نیمه‌باز `[start, end)` باشد تا دو رزرو متوالی با مرز مشترک مجاز بمانند.
5. slot باید داخل ساعات کاری متخصص و کلینیک باشد، با تعطیلی/مرخصی/exception تداخل نکند، از حداقل زمان پیش‌رزرو و سقف افق رزرو تبعیت کند و با appointment فعال همان متخصص overlap نداشته باشد.
6. ایجاد نوبت عمومی باید در یک transaction انجام شود: normalize مشتری، بررسی eligibility، گرفتن snapshot خدمت، recheck ظرفیت، ذخیره Appointment و History، ساخت اعلان و ثبت idempotency.
7. دو درخواست هم‌زمان برای آخرین slot نباید هر دو موفق شوند. از قفل/transaction دیتابیس با recheck استفاده کن و در صورت امکان برای بازه‌های فعال specialist از exclusion constraint PostgreSQL با `tstzrange` و `btree_gist` کمک بگیر. راه‌حل concurrency را با تست integration اثبات کن.
8. نوبت آنلاین ابتدا `PENDING` است و تا زمان تأیید/انقضای hold ظرفیت را اشغال می‌کند. مدت hold configurable باشد. job زمان‌بندی‌شده holdهای منقضی را `EXPIRED` کند؛ لغو و عدم مراجعه ظرفیت را آزاد می‌کنند. transitionهای غیرمجاز رد شوند.
9. تغییر status همیشه History، actor، timestamp و در صورت لغو reason را ثبت کند. تغییر زمان/متخصص هم conflict check و تاریخچه تغییر را دارد.
10. تماس تکراری مشتری با یک موبایل canonical به همان Customer متصل شود؛ تماس از سایت اطلاعات قبلی داخلی را overwrite نکند.
11. حذف سرویس/متخصص/مشتری‌ای که سابقه دارد باید archive/inactivate باشد، نه حذف آبشاری سوابق.
12. نوبت پس از ثبت باید در سایت کد پیگیری، در admin list، تقویم مشتری و داشبورد دیده شود. لغو/تأیید/تغییر ساعت باید اعلان داخلی بسازد.

## احراز هویت و حفاظت داده

- endpointهای `/admin/**` به‌طور پیش‌فرض بسته باشند؛ فقط login عمومی باشد.
- روش session را صریح پیاده کن. برای SPA هم‌مبدأ/سازگار، cookie با `HttpOnly`، `Secure` در production و `SameSite` مناسب را ترجیح بده و CSRF را درست پوشش بده؛ اگر Bearer انتخاب می‌کنی، دلیل و نگهداری امن token را مستند کن. secretها فقط از env/secret store خوانده شوند.
- password hashing با الگوریتم adaptive استاندارد مثل BCrypt/Argon2، محدودسازی تلاش login، logout واقعی و CORS محدود به originهای تنظیم‌شده.
- نقش و مجوز روی service method یا policy server-side enforce شود. API عمومی هرگز internal note، تاریخچه داخلی، پرداخت، mobile/email اضافی یا شناسه‌های قابل سوءاستفاده را افشا نکند.
- شماره موبایل، پیام تماس و یادداشت مشتری PII هستند: log و analytics باید حذف/ماسک شوند. rate limit برای availability، booking، lookup tracking و contact بگذار.
- policy نگهداری/حذف PII را مستند و امکان archive/حذف طبق policy فراهم کن. seed توسعه فقط شماره/نام ساختگی مشخصاً demo داشته باشد.

## اتصال فرانت‌اند

1. API client واحد بساز: base URL از `VITE_API_BASE_URL`، timeout، JSON parsing، Problem Details به خطای قابل نمایش، credentials/session مناسب و typeهای response. secret داخل Vite env نگذار.
2. برای domainهای فرانت interface/repository تعریف کن و `MockAdminRepository` و `ApiAdminRepository` را پشت یک provider/factory قابل انتخاب نگه دار. production به API وصل باشد و UI مستقیم localStorage نخواند.
3. `BookingPage` را به API flow وصل کن: دریافت catalog → دریافت متخصص مجاز → دریافت availability بر اساس انتخاب service/specialist/date → انتخاب slot → ارسال booking → نمایش tracking code واقعی. با تغییر خدمت/متخصص، slot قبلی پاک شود.
4. آداپتور Booking را به‌روزرسانی کن تا `busy={() => []}`، `BOOKING_HOURS` و مدت hard-coded حذف شوند؛ loading، no-slot، خطای 409 و retry state طراحی شود.
5. خدمات و متخصصان سایت و ادمین از API/repository مشترک بخوانند تا دو catalog موازی وجود نداشته باشد. DTO عمومی، داده خصوصی admin را نگیرد.
6. همه صفحات `/admin` از API/repository بخوانند. create/update/status action بعد از موفقیت cache/state را refresh کند؛ خطاهای field-level و 401/403 را قابل‌فهم نمایش بده.
7. `AppointmentStatus` فرانت را با `EXPIRED` در صورت پیاده‌سازی همگام کن. enum mapping برای camelCase و UPPER_SNAKE_CASE را در یک adapter واحد انجام بده.
8. زمان‌نمایی: request timestamp با offset روشن، response UTC/offsetدار، تبدیل Jalali در فرانت. تست timezone را برای نیمه‌شب، تغییر ساعت سیستم و DST احتمالی اضافه کن.
9. Admin services/specialists CRUD رابطه many-to-many را از API بگیرد؛ شناسه‌ها و category icons را frontend mapping کند.
10. dashboard/report مقدار ثابت نداشته باشند؛ summaryهای API فقط با بازه فیلتر محاسبه شوند. کارت درآمد تنها وقتی payment data موجود است نشان داده شود.

## پیکربندی و اجرای محلی

- `compose.yaml` برای PostgreSQL محلی با volume و healthcheck ایجاد کن. credential توسعه در `.env.example` placeholder باشد و فایل secret واقعی commit نشود.
- `application.yml` پروفایل‌های `local`، `test` و `prod` را جدا کند. تست از PostgreSQL واقعی/ Testcontainers استفاده کند، نه H2 برای constraintهای خاص PostgreSQL.
- Flyway migration برای schema، index، FK، enum/check constraints و exclusion extension/constraint در صورت انتخاب بنویس.
- health/liveness endpoint و graceful shutdown مناسب اضافه کن. اطلاعات credential را در health response چاپ نکن.
- README backend شامل پیش‌نیاز، راه‌اندازی PostgreSQL، env، migration، اجرای backend، OpenAPI، ساخت admin user اولیه به روش امن و اتصال frontend باشد. password پیش‌فرض یا admin seed قابل‌استفاده در production نساز.
- startup با داده واقعی نامعلوم همچنان ممکن باشد؛ ClinicSettings را تنظیم‌نشده نگه دارد و رزرو را تا تکمیل حداقل تنظیمات امن و قابل توضیح غیرفعال کند.

## تست‌های الزامی

برای منطق دامنه و مسیرهای واقعی تست بنویس:

- unit: normalize موبایل، تبدیل timezone، slot generation، ساعات کاری، تعطیلی و انتقال status.
- integration: migration روی PostgreSQL، CRUD، FK/index، pagination، snapshot قیمت/مدت و عدم hard-delete سوابق.
- رزرو: service/specialist ناسازگار، خارج ساعت، تعطیلی، conflict، overlap مرزی مجاز، duplicate idempotency key، مشتری موجود، رزرو pending و انقضای hold.
- concurrency: دو درخواست هم‌زمان برای یک متخصص/slot؛ دقیقاً یکی موفق و دیگری `409 SLOT_UNAVAILABLE` شود.
- security: `/admin/**` بدون auth بسته، roleها محدود، public DTO بدون PII داخلی، CSRF/CORS/session policy و rate limit.
- API contract: endpoint عمومی availability و booking و endpoint admin تغییر status/پرداخت، response DTO و Problem Details.
- فرانت: build/type-check و در صورت وجود زیرساخت، جریان اتصال رزرو تا tracking code و دریافت داده admin.

## معیار پذیرش end-to-end

کار زمانی کامل است که با PostgreSQL تازه و بدون داده واقعی این سناریو کار کند:

1. مدیر وارد شود و اطلاعات پایه کلینیک، روز تعطیل، ساعت کاری، خدمت و مدت آن را تنظیم کند؛ قیمت می‌تواند نامشخص بماند.
2. مدیر متخصص را ایجاد کند، خدمات مجاز و ساعت/روز حضور او را تنظیم کند.
3. سایت عمومی همان خدمت و متخصص فعال را از API دریافت کند.
4. visitor فقط slotهای معتبر دریافت کند و رزرو آنلاین ثبت کند.
5. سرور مشتری را normalize/create-or-match کند، مدت پایان و price snapshot را خودش بسازد، overlap را در دیتابیس check کند و یک `PENDING` با history و tracking code ثبت کند.
6. دو درخواست موازی برای یک slot باعث double-booking نشوند.
7. سایت confirmation با کد پیگیری غیرخالی نشان دهد و endpoint پیگیری فقط اطلاعات امن رزرو را برگرداند.
8. مدیر همان نوبت را در داشبورد، فهرست و تقویم ببیند؛ تأیید، تغییر زمان، لغو با علت، انجام خدمت و عدم مراجعه history و notification تولید کنند.
9. پروفایل مشتری تاریخچه نوبت‌ها را نشان دهد؛ تغییر بعدی تعرفه/مدت، snapshot نوبت قبلی را تغییر ندهد.
10. ثبت پرداخت دستی دمو مانده و آمار مالی را درست به‌روز کند؛ بدون اتصال gateway یا ادعای تراکنش بانکی.
11. گزارش در بازه زمانی انتخاب‌شده از دیتابیس محاسبه شود؛ داده خالی Empty State روشن بدهد.
12. تغییرات بعد از restart باقی بمانند، migration از صفر اجرا شود و دسترسی admin بدون session مسدود باشد.

## پایان کار Agent

در پاسخ نهایی، فایل‌ها و مسیرهای دقیق، معماری و endpointهای ساخته‌شده، روش اجرای محلی، migration/test/build نتیجه و هر مقدار واقعی که مدیر باید وارد کند را فهرست کن. مورد ناقص را «پیاده‌سازی‌شده» معرفی نکن و برای داده‌های واقعی کلینیک چیزی نساز.
