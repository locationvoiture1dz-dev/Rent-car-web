import { BookingStatus, Language, PdfSlotId, VehicleCategory } from '../types/app';

export interface Translations {
  langSwitchLabel: string;
  nav: {
    categories: Record<VehicleCategory, string>;
    dashboard: string;
    menuOpen: string;
    menuClose: string;
    skipToContent: string;
  };
  hero: {
    headline: string;
    description: string;
    browseCta: string;
    whatsappCta: string;
    fleetLabel: string;
  };
  categories: Record<
    VehicleCategory,
    {
      title: string;
      subtitle: string;
      countLabel: (count: number) => string;
    }
  >;
  fleet: {
    sectionTitle: string;
    sectionDesc: string;
    allFilter: string;
    priceUnset: string;
    priceSuffix: string;
    perDay: string;
    availableLabel: string;
    unavailableLabel: string;
    bookNow: string;
    bookWhatsapp: string;
    emptyCategory: string;
    imageAltFallback: string;
  };
  booking: {
    modalTitle: string;
    closeLabel: string;
    selectVehicleLabel: string;
    startDateLabel: string;
    endDateLabel: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    customerPhoneLabel: string;
    customerPhonePlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    durationLabel: string;
    daysUnit: (n: number) => string;
    estimatedTotalLabel: string;
    pricePending: string;
    submitBtn: string;
    submittingBtn: string;
    validationName: string;
    validationPhone: string;
    validationDates: string;
    validationOrder: string;
    cancelBtn: string;
    sheetInfo: string;
  };
  orderSuccess: {
    title: string;
    subtitle: string;
    referenceLabel: string;
    vehicleLabel: string;
    datesLabel: string;
    durationLabel: string;
    totalLabel: string;
    customerLabel: string;
    phoneLabel: string;
    sheetStatusTitle: string;
    sheetSent: string;
    sheetNotConfigured: string;
    sheetFailed: string;
    whatsappFollowUp: string;
    backHome: string;
    newBooking: string;
  };
  login: {
    title: string;
    subtitle: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submitBtn: string;
    verifyingBtn: string;
    errorInvalid: string;
    errorEmpty: string;
    backToSite: string;
    defaultUserHint: string;
  };
  contact: {
    title: string;
    description: string;
    whatsappBtn: string;
    socialTitle: string;
    socialEmpty: string;
    socialConfigureHint: string;
    openDashboard: string;
  };
  footer: {
    categoriesTitle: string;
    socialTitle: string;
    dashboardLink: string;
    rights: (name: string) => string;
    socialNone: string;
  };
  floatingWhatsapp: {
    label: string;
    ariaLabel: string;
  };
  seo: {
    title: (name: string) => string;
    description: (name: string) => string;
  };
  whatsappMessages: {
    general: (siteName: string) => string;
    booking: (siteName: string, vehicleName: string, priceLabel: string) => string;
    bookingOrder: (
      siteName: string,
      orderId: string,
      vehicleName: string,
      startDate: string,
      endDate: string,
      days: number,
      totalLabel: string,
      customerName: string
    ) => string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    backToSite: string;
    logoutBtn: string;
    signedInAs: string;
    roleAdmin: string;
    roleEmployee: string;
    privateNotice: string;
    savedToast: string;
    resetBtn: string;
    resetConfirm: string;
    resetCancel: string;
    resetDoneToast: string;
    tabs: {
      bookings: string;
      brand: string;
      contact: string;
      fleet: string;
      sheets: string;
      users: string;
      documents: string;
    };
    bookings: {
      heading: string;
      desc: string;
      emptyState: string;
      colRef: string;
      colCustomer: string;
      colVehicle: string;
      colDates: string;
      colTotal: string;
      colSheet: string;
      colStatus: string;
      sheetSentLabel: string;
      sheetLocalLabel: string;
      sheetFailedLabel: string;
      whatsappReply: string;
      deleteBtn: string;
      statuses: Record<BookingStatus, string>;
    };
    users: {
      heading: string;
      desc: string;
      changePasswordHeading: string;
      changePasswordDesc: string;
      currentPasswordLabel: string;
      newPasswordLabel: string;
      confirmPasswordLabel: string;
      changePasswordBtn: string;
      passwordWrongCurrent: string;
      passwordMismatch: string;
      passwordTooShort: string;
      passwordChanged: string;
      addUserHeading: string;
      addUserDesc: string;
      usernameLabel: string;
      usernamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      displayNameLabel: string;
      displayNamePlaceholder: string;
      roleLabel: string;
      roleEmployeeOption: string;
      roleAdminOption: string;
      initialPasswordLabel: string;
      addUserBtn: string;
      userExistsError: string;
      userFieldsRequired: string;
      userAddedToast: string;
      listHeading: string;
      deleteUserBtn: string;
      resetUserPassBtn: string;
      newPassPromptLabel: string;
      saveNewPassBtn: string;
      cancelBtn: string;
      cannotDeleteSelf: string;
      cannotDeleteLastAdmin: string;
      userPassUpdated: string;
      youBadge: string;
    };
    brand: {
      heading: string;
      desc: string;
      siteNameLabel: string;
      siteNamePlaceholder: string;
      siteNameRequired: string;
      saveBtn: string;
      previewTitle: string;
      previewNav: string;
      previewTab: string;
      previewOg: string;
      previewWhatsapp: string;
    };
    contact: {
      heading: string;
      desc: string;
      whatsappLabel: string;
      whatsappPlaceholder: string;
      whatsappHint: string;
      whatsappPreview: string;
      whatsappUnsetNote: string;
      socialsHeading: string;
      socialsDesc: string;
      invalidUrl: string;
      saveBtn: string;
      socialLabels: {
        facebook: string;
        instagram: string;
        tiktok: string;
        youtube: string;
        linkedin: string;
        x: string;
      };
    };
    fleet: {
      heading: string;
      desc: string;
      addBtn: string;
      nameArLabel: string;
      nameFrLabel: string;
      categoryLabel: string;
      priceLabel: string;
      pricePlaceholder: string;
      imageLabel: string;
      imagePlaceholder: string;
      availableToggle: string;
      deleteBtn: string;
      saveBtn: string;
      defaultNewAr: string;
      defaultNewFr: string;
      emptyNote: string;
    };
    sheets: {
      heading: string;
      desc: string;
      noCloudBadge: string;
      sheetUrlLabel: string;
      sheetUrlPlaceholder: string;
      scriptUrlLabel: string;
      scriptUrlPlaceholder: string;
      saveBtn: string;
      syncBtn: string;
      syncingBtn: string;
      lastSynced: string;
      neverSynced: string;
      syncMissingUrl: string;
      syncInvalidUrl: string;
      syncSuccess: (count?: number) => string;
      syncError: string;
      noteText: string;
      snippetTitle: string;
      snippetDesc: string;
      copyCodeBtn: string;
      copiedBtn: string;
    };
    documents: {
      heading: string;
      desc: string;
      ownerOnlyLabel: string;
      urlLabel: string;
      urlPlaceholder: string;
      uploadBtn: string;
      replaceBtn: string;
      previewBtn: string;
      downloadBtn: string;
      clearBtn: string;
      saveBtn: string;
      emptyStatus: string;
      fileAttached: string;
      urlAttached: string;
      fileTooLarge: string;
      invalidFileType: string;
      invalidUrl: string;
      slots: Record<PdfSlotId, { title: string; subtitle: string }>;
    };
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ar: {
    langSwitchLabel: 'Français',
    nav: {
      categories: {
        voitures: 'السيارات',
        motos: 'الدراجات',
        camions: 'الشاحنات',
        bus: 'الحافلات',
      },
      dashboard: 'لوحة التحكم',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      skipToContent: 'الانتقال إلى المحتوى',
    },
    hero: {
      headline: 'تنقّل بحرية عبر السيارات والدراجات والشاحنات والحافلات',
      description:
        'تصفح الأسطول، حدد تاريخ الحجز بسهولة وأرسل طلبك مباشرة إلى جدول الحجوزات أو عبر واتساب.',
      browseCta: 'تصفح الأسطول واحجز',
      whatsappCta: 'تواصل عبر واتساب',
      fleetLabel: 'فئات الأسطول',
    },
    categories: {
      voitures: {
        title: 'السيارات',
        subtitle: 'سيارات المدينة والسيدان للتنقل اليومي والمهني.',
        countLabel: (n) => (n === 1 ? 'مركبة واحدة' : `${n} مركبات`),
      },
      motos: {
        title: 'الدراجات',
        subtitle: 'دراجات عملية للتنقل السريع داخل المدن.',
        countLabel: (n) => (n === 1 ? 'مركبة واحدة' : `${n} مركبات`),
      },
      camions: {
        title: 'الشاحنات',
        subtitle: 'شاحنات نفعية مخصصة للنقل والخدمات اللوجستية.',
        countLabel: (n) => (n === 1 ? 'مركبة واحدة' : `${n} مركبات`),
      },
      bus: {
        title: 'الحافلات',
        subtitle: 'حافلات مخصصة لنقل المجموعات والرحلات.',
        countLabel: (n) => (n === 1 ? 'مركبة واحدة' : `${n} مركبات`),
      },
    },
    fleet: {
      sectionTitle: 'أسطول المركبات',
      sectionDesc: 'اختر المركبة المناسبة وحدد تاريخ البداية والنهاية لإرسال طلب الحجز فوراً.',
      allFilter: 'الكل',
      priceUnset: 'سيتم تحديد السعر',
      priceSuffix: 'د.ج',
      perDay: '/ يوم',
      availableLabel: 'متاحة',
      unavailableLabel: 'غير متاحة حالياً',
      bookNow: 'احجز الآن',
      bookWhatsapp: 'واتساب',
      emptyCategory: 'لا توجد مركبات مضافة في هذه الفئة حالياً.',
      imageAltFallback: 'صورة مركبة',
    },
    booking: {
      modalTitle: 'تأكيد طلب الحجز',
      closeLabel: 'إغلاق',
      selectVehicleLabel: 'المركبة المختارة',
      startDateLabel: 'تاريخ بداية الحجز',
      endDateLabel: 'تاريخ نهاية الحجز',
      customerNameLabel: 'الاسم الكامل',
      customerNamePlaceholder: 'أدخل اسمك الكامل',
      customerPhoneLabel: 'رقم الهاتف أو واتساب',
      customerPhonePlaceholder: 'مثال: 05XXXXXXXX',
      noteLabel: 'ملاحظة إضافية (اختياري)',
      notePlaceholder: 'وقت الاستلام أو أي تفاصيل إضافية',
      durationLabel: 'مدة الحجز',
      daysUnit: (n) => (n === 1 ? 'يوم واحد' : n === 2 ? 'يومان' : `${n} أيام`),
      estimatedTotalLabel: 'المجموع التقديري',
      pricePending: 'سيتم تحديد السعر عند التأكيد',
      submitBtn: 'إرسال طلب الحجز',
      submittingBtn: 'جاري إرسال الطلب...',
      validationName: 'يرجى إدخال الاسم الكامل.',
      validationPhone: 'يرجى إدخال رقم هاتف صحيح.',
      validationDates: 'يرجى تحديد تاريخ بداية ونهاية الحجز.',
      validationOrder: 'يجب أن يكون تاريخ النهاية بعد أو نفس تاريخ البداية.',
      cancelBtn: 'إلغاء',
      sheetInfo: 'يتم تسجيل طلبك تلقائياً وإرساله إلى Google Sheet عند ربطه في لوحة التحكم.',
    },
    orderSuccess: {
      title: 'لقد تم الطلب بنجاح',
      subtitle: 'تم تسجيل طلب الحجز الخاص بك بنجاح ويمكنك متابعة تفاصيله أدناه.',
      referenceLabel: 'رقم الطلب',
      vehicleLabel: 'المركبة',
      datesLabel: 'فترة الحجز',
      durationLabel: 'المدة',
      totalLabel: 'السعر التقديري',
      customerLabel: 'الاسم',
      phoneLabel: 'رقم الهاتف',
      sheetStatusTitle: 'حالة الإرسال إلى Google Sheet',
      sheetSent: 'تم إرسال الطلب وحفظه في Google Sheet بنجاح.',
      sheetNotConfigured: 'تم حفظ الطلب بنجاح محلياً (لم يُضف رابط Google Apps Script بعد في لوحة التحكم).',
      sheetFailed: 'تم حفظ الطلب محلياً بنجاح، لكن تعذر الوصول إلى رابط Google Sheet حالياً.',
      whatsappFollowUp: 'متابعة الطلب عبر واتساب (اختياري)',
      backHome: 'العودة إلى الرئيسية',
      newBooking: 'تصفح مركبات أخرى',
    },
    login: {
      title: 'تسجيل الدخول إلى لوحة التحكم',
      subtitle: 'أدخل البريد الإلكتروني أو اسم المستخدم وكلمة السر للوصول إلى إدارة الموقع والحجوزات.',
      usernameLabel: 'البريد الإلكتروني أو اسم المستخدم',
      usernamePlaceholder: 'locationvoiture1dz@gmail.com / admin',
      passwordLabel: 'كلمة السر',
      passwordPlaceholder: 'أدخل كلمة السر',
      submitBtn: 'دخول',
      verifyingBtn: 'جاري التحقق...',
      errorInvalid: 'البريد الإلكتروني أو اسم المستخدم أو كلمة السر غير صحيحة.',
      errorEmpty: 'يرجى إدخال البريد الإلكتروني أو اسم المستخدم وكلمة السر.',
      backToSite: 'العودة للموقع',
      defaultUserHint: 'يمكن لصاحب المتجر الدخول بالبريد الإلكتروني أو باسم المستخدم admin (ويمكن تغيير كلمة السر وإضافة موظفين من الداخل).',
    },
    contact: {
      title: 'تواصل معنا مباشرة',
      description:
        'للحجز السريع أو الاستفسار عن توفر المركبات والأسعار بعملة (د.ج)، تواصل عبر واتساب أو تابع حساباتنا الرسمية.',
      whatsappBtn: 'محادثة واتساب مباشرة',
      socialTitle: 'حسابات التواصل الاجتماعي',
      socialEmpty: 'لم تتم إضافة روابط التواصل الاجتماعي بعد.',
      socialConfigureHint: 'يمكن لصاحب الموقع إضافتها وتعديلها من لوحة التحكم.',
      openDashboard: 'إعداد الروابط في لوحة التحكم',
    },
    footer: {
      categoriesTitle: 'أقسام الأسطول',
      socialTitle: 'التواصل الاجتماعي',
      dashboardLink: 'لوحة التحكم',
      rights: (name) => `${name}: جميع الحقوق محفوظة`,
      socialNone: 'لا توجد روابط مضافة بعد',
    },
    floatingWhatsapp: {
      label: 'واتساب',
      ariaLabel: 'تواصل الآن عبر واتساب',
    },
    seo: {
      title: (name) => `${name} | كراء السيارات والدراجات والشاحنات والحافلات`,
      description: (name) =>
        `تصفح أسطول ${name} لكراء السيارات، الدراجات، الشاحنات والحافلات بأسعار واضحة بالدينار الجزائري (د.ج). تواصل واحجز بسهولة عبر واتساب.`,
    },
    whatsappMessages: {
      general: (siteName) =>
        `مرحباً ${siteName}، أود الاستفسار عن كراء مركبة ومعرفة التوفر والأسعار بالدينار الجزائري (د.ج).`,
      booking: (siteName, vehicleName, priceLabel) =>
        `مرحباً ${siteName}، أرغب في حجز: ${vehicleName} | السعر المعروض: ${priceLabel}.`,
      bookingOrder: (
        siteName,
        orderId,
        vehicleName,
        startDate,
        endDate,
        days,
        totalLabel,
        customerName
      ) =>
        `مرحباً ${siteName}، تم تسجيل طلب الحجز رقم ${orderId}.\nالاسم: ${customerName}\nالمركبة: ${vehicleName}\nمن: ${startDate} إلى: ${endDate} (${days} يوم)\nالمجموع التقديري: ${totalLabel}`,
    },
    dashboard: {
      title: 'لوحة التحكم',
      subtitle: 'إدارة الحجوزات، هوية الموقع، الأسطول، المستخدمين، Google Sheets، والوثائق الخاصة.',
      backToSite: 'العودة للموقع',
      logoutBtn: 'تسجيل الخروج',
      signedInAs: 'الحساب الحالي:',
      roleAdmin: 'مدير',
      roleEmployee: 'موظف',
      privateNotice: 'جميع الإعدادات والحجوزات تُحفظ محلياً، مع إرسال الطلبات مباشرة إلى Google Sheet عند ضبط الرابط.',
      savedToast: 'تم حفظ التغييرات وتحديث الموقع فوراً.',
      resetBtn: 'إعادة الضبط',
      resetConfirm: 'تأكيد إعادة الضبط',
      resetCancel: 'إلغاء',
      resetDoneToast: 'تمت استعادة الإعدادات الافتراضية.',
      tabs: {
        bookings: 'الحجوزات',
        brand: 'الهوية العامة',
        contact: 'واتساب والتواصل',
        fleet: 'الأسطول والأسعار',
        sheets: 'Google Sheets',
        users: 'المستخدمون والأمان',
        documents: 'الوثائق السرية (PDF)',
      },
      bookings: {
        heading: 'طلبات الحجز الواردة',
        desc: 'كل طلب حجز يرسله الزائر يظهر هنا مع حالة الإرسال إلى Google Sheet.',
        emptyState: 'لا توجد طلبات حجز مسجلة بعد.',
        colRef: 'رقم الطلب',
        colCustomer: 'الزبون',
        colVehicle: 'المركبة',
        colDates: 'التواريخ',
        colTotal: 'المجموع',
        colSheet: 'Google Sheet',
        colStatus: 'الحالة',
        sheetSentLabel: 'أُرسل للشيت',
        sheetLocalLabel: 'محفوظ محلياً',
        sheetFailedLabel: 'تعذر الإرسال',
        whatsappReply: 'واتساب',
        deleteBtn: 'حذف',
        statuses: {
          new: 'جديد',
          confirmed: 'مؤكد',
          completed: 'مكتمل',
          cancelled: 'ملغى',
        },
      },
      users: {
        heading: 'إدارة المستخدمين وكلمات السر',
        desc: 'يمكنك تغيير كلمة السر الخاصة بك وإضافة حسابات جديدة للموظفين بصلاحيات محددة.',
        changePasswordHeading: 'تغيير كلمة السر الخاصة بحسابك',
        changePasswordDesc: 'أدخل كلمة السر الحالية ثم كلمة السر الجديدة.',
        currentPasswordLabel: 'كلمة السر الحالية',
        newPasswordLabel: 'كلمة السر الجديدة',
        confirmPasswordLabel: 'تأكيد كلمة السر الجديدة',
        changePasswordBtn: 'تحديث كلمة السر',
        passwordWrongCurrent: 'كلمة السر الحالية غير صحيحة.',
        passwordMismatch: 'كلمتا السر الجديدتان غير متطابقتين.',
        passwordTooShort: 'يجب أن تتكون كلمة السر من 4 أحرف على الأقل.',
        passwordChanged: 'تم تغيير كلمة السر بنجاح.',
        addUserHeading: 'إضافة مستخدم جديد (موظف أو مدير)',
        addUserDesc: 'يمكن للموظف إدارة الحجوزات والأسطول وتغيير كلمة سره، بينما يحتفظ المدير بكامل الصلاحيات.',
        usernameLabel: 'اسم المستخدم (بالإنجليزية بدون مسافات)',
        usernamePlaceholder: 'مثال: karim',
        emailLabel: 'البريد الإلكتروني (اختياري للدخول)',
        emailPlaceholder: 'مثال: name@gmail.com',
        displayNameLabel: 'الاسم الكامل',
        displayNamePlaceholder: 'مثال: كريم بن علي',
        roleLabel: 'الصلاحية',
        roleEmployeeOption: 'موظف (الحجوزات والأسطول)',
        roleAdminOption: 'مدير (كامل الصلاحيات)',
        initialPasswordLabel: 'كلمة السر المبدئية',
        addUserBtn: 'إضافة المستخدم',
        userExistsError: 'اسم المستخدم مستخدم مسبقاً.',
        userFieldsRequired: 'يرجى ملء جميع الحقول بشكل صحيح.',
        userAddedToast: 'تمت إضافة المستخدم الجديد بنجاح.',
        listHeading: 'قائمة المستخدمين',
        deleteUserBtn: 'حذف',
        resetUserPassBtn: 'تغيير كلمة السر',
        newPassPromptLabel: 'كلمة سر جديدة',
        saveNewPassBtn: 'حفظ',
        cancelBtn: 'إلغاء',
        cannotDeleteSelf: 'لا يمكنك حذف حسابك أثناء تسجيل الدخول.',
        cannotDeleteLastAdmin: 'يجب بقاء حساب مدير واحد على الأقل.',
        userPassUpdated: 'تم تحديث كلمة سر المستخدم بنجاح.',
        youBadge: 'أنت',
      },
      brand: {
        heading: 'إعدادات الهوية العامة',
        desc: 'عند تعديل اسم الموقع وحفظه، يتغير تلقائياً في الشريط العلوي، الواجهة الرئيسية، التذييل، عنوان المتصفح، وسوم المشاركة، ورسائل واتساب.',
        siteNameLabel: 'اسم الموقع التجاري',
        siteNamePlaceholder: 'location voiture',
        siteNameRequired: 'يرجى إدخال اسم الموقع.',
        saveBtn: 'حفظ الهوية',
        previewTitle: 'معاينة فورية للتحديث',
        previewNav: 'الشريط العلوي',
        previewTab: 'عنوان المتصفح (title)',
        previewOg: 'وسم المشاركة (og:title)',
        previewWhatsapp: 'رسالة واتساب الجاهزة',
      },
      contact: {
        heading: 'رقم واتساب وروابط التواصل الاجتماعي',
        desc: 'يُستخدم رقم واتساب في الزر العائم في كل الصفحات وفي أزرار الحجز والمتابعة.',
        whatsappLabel: 'رقم واتساب (بصيغة دولية بدون + أو مسافات)',
        whatsappPlaceholder: 'مثال: 213XXXXXXXXX',
        whatsappHint: 'اتركه فارغاً أو أدخل رقمك الفعلي بصيغة 213 متبوعة بالرقم.',
        whatsappPreview: 'رابط واتساب الناتج',
        whatsappUnsetNote: 'لم يُحدد رقم بعد: سيفتح الزر تطبيق واتساب مع الرسالة الجاهزة مباشرة.',
        socialsHeading: 'روابط حسابات التواصل الاجتماعي',
        socialsDesc: 'تظهر الحسابات التي تضيف رابطها فقط للزوار في قسم التواصل والتذييل.',
        invalidUrl: 'يرجى إدخال رابط يبدأ بـ http:// أو https://',
        saveBtn: 'حفظ إعدادات التواصل',
        socialLabels: {
          facebook: 'Facebook',
          instagram: 'Instagram',
          tiktok: 'TikTok',
          youtube: 'YouTube',
          linkedin: 'LinkedIn',
          x: 'X (Twitter)',
        },
      },
      fleet: {
        heading: 'إدارة الأسطول والأسعار (د.ج)',
        desc: 'عدّل أسماء المركبات وأسعارها بالدينار الجزائري (د.ج). القيمة الفارغة تُعرض كـ "0 د.ج / سيتم تحديد السعر".',
        addBtn: 'إضافة مركبة جديدة',
        nameArLabel: 'الاسم (عربي)',
        nameFrLabel: 'الاسم (فرنسي)',
        categoryLabel: 'الفئة',
        priceLabel: 'السعر لليوم (د.ج)',
        pricePlaceholder: 'اتركه فارغاً لـ سيتم تحديد السعر',
        imageLabel: 'رابط الصورة (اختياري)',
        imagePlaceholder: 'https://...',
        availableToggle: 'متاحة للعرض والحجز',
        deleteBtn: 'حذف',
        saveBtn: 'حفظ تغييرات الأسطول',
        defaultNewAr: 'مركبة جديدة (نموذج)',
        defaultNewFr: 'Nouveau véhicule (Modèle)',
        emptyNote: 'لا توجد مركبات حالياً. أضف مركبة جديدة من الزر أعلاه.',
      },
      sheets: {
        heading: 'إعدادات الربط مع Google Sheets و Google Apps Script',
        desc: 'يُستخدم رابط Web App لاستقبال كل طلبات الحجز الجديدة تلقائياً في جدول Google Sheet، بدون Google Cloud أو Firebase أو OAuth.',
        noCloudBadge: 'بدون Google Cloud أو OAuth',
        sheetUrlLabel: 'رابط Google Sheet',
        sheetUrlPlaceholder: 'https://docs.google.com/spreadsheets/d/...',
        scriptUrlLabel: 'رابط Google Apps Script (Web App URL)',
        scriptUrlPlaceholder: 'https://script.google.com/macros/s/.../exec',
        saveBtn: 'حفظ الروابط',
        syncBtn: 'اختبار الاتصال',
        syncingBtn: 'جاري الاختبار...',
        lastSynced: 'آخر اختبار:',
        neverSynced: 'لم يتم الاختبار بعد',
        syncMissingUrl: 'أدخل رابط Google Apps Script أولاً لاختبار الاتصال.',
        syncInvalidUrl: 'يرجى إدخال رابط HTTPS صالح.',
        syncSuccess: (count) =>
          typeof count === 'number'
            ? `تم الاتصال بنجاح واستلام ${count} سجل من الرابط.`
            : 'تم الاتصال برابط Google Apps Script بنجاح.',
        syncError:
          'تعذّر قراءة الاستجابة مباشرة (تأكد من نشر السكربت بصلاحية Anyone وتفعيل إرجاع JSON).',
        noteText: 'تُحفظ الروابط محلياً في متصفحك. عند إرسال الزائر لطلب حجز يتم إرساله عبر POST إلى رابط Apps Script.',
        snippetTitle: 'كود Google Apps Script الجاهز لاستقبال الحجوزات',
        snippetDesc: 'من داخل Google Sheet: افتح Extensions ثم Apps Script، الصق الكود، ثم Deploy ← New deployment ← Web app بصلاحية Anyone.',
        copyCodeBtn: 'نسخ الكود',
        copiedBtn: 'تم النسخ',
      },
      documents: {
        heading: 'الوثائق السرية لصاحب الموقع (PDF)',
        desc: 'هذه الخانات الأربع معزولة تماماً داخل لوحة التحكم ولا تظهر إطلاقاً في واجهة الزائر أو للموظفين.',
        ownerOnlyLabel: 'خاصة بالمدير فقط: غير مرئية للزوار',
        urlLabel: 'رابط ملف PDF',
        urlPlaceholder: 'https://.../document.pdf',
        uploadBtn: 'رفع ملف PDF',
        replaceBtn: 'استبدال الملف',
        previewBtn: 'فتح / معاينة',
        downloadBtn: 'تحميل',
        clearBtn: 'إزالة',
        saveBtn: 'حفظ الوثائق',
        emptyStatus: 'غير مضاف بعد',
        fileAttached: 'ملف مرفق محلياً',
        urlAttached: 'رابط PDF محفوظ',
        fileTooLarge: 'حجم الملف كبير جداً للتخزين المحلي (الحد الأقصى 1.5 ميغابايت). استخدم رابط PDF مباشرة.',
        invalidFileType: 'يرجى اختيار ملف بصيغة PDF فقط.',
        invalidUrl: 'يرجى إدخال رابط PDF صحيح يبدأ بـ http:// أو https://',
        slots: {
          termsAr: {
            title: '1. وثيقة شروط الكراء (بالعربية)',
            subtitle: 'النسخة العربية لشروط الكراء الخاصة بالإدارة فقط.',
          },
          termsFr: {
            title: '2. وثيقة شروط الكراء (بالفرنسية)',
            subtitle: 'النسخة الفرنسية لشروط الكراء الخاصة بالإدارة فقط.',
          },
          termsGeneral: {
            title: '3. وثيقة شروط الكراء (إضافية / عامة)',
            subtitle: 'ملحق أو نسخة عامة خاصة بصاحب الموقع.',
          },
          contract: {
            title: '4. وثيقة عقد الكراء',
            subtitle: 'نموذج عقد الكراء الخاص بالإدارة فقط.',
          },
        },
      },
    },
  },
  fr: {
    langSwitchLabel: 'العربية',
    nav: {
      categories: {
        voitures: 'Voitures',
        motos: 'Motos / Vélos',
        camions: 'Camions',
        bus: 'Bus',
      },
      dashboard: 'Tableau de bord',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      skipToContent: 'Aller au contenu',
    },
    hero: {
      headline: 'Circulez librement en voiture, moto, camion ou bus',
      description:
        'Choisissez votre véhicule, sélectionnez vos dates et envoyez votre réservation vers Google Sheet ou via WhatsApp.',
      browseCta: 'Explorer et réserver',
      whatsappCta: 'Contacter sur WhatsApp',
      fleetLabel: 'Catégories de la flotte',
    },
    categories: {
      voitures: {
        title: 'Voitures',
        subtitle: 'Citadines et berlines pour vos déplacements quotidiens et professionnels.',
        countLabel: (n) => (n <= 1 ? `${n} véhicule` : `${n} véhicules`),
      },
      motos: {
        title: 'Motos / Vélos',
        subtitle: 'Deux-roues pratiques pour circuler rapidement en ville.',
        countLabel: (n) => (n <= 1 ? `${n} véhicule` : `${n} véhicules`),
      },
      camions: {
        title: 'Camions',
        subtitle: 'Véhicules utilitaires pour le transport et la logistique.',
        countLabel: (n) => (n <= 1 ? `${n} véhicule` : `${n} véhicules`),
      },
      bus: {
        title: 'Bus',
        subtitle: 'Autocars et bus adaptés au transport de groupes.',
        countLabel: (n) => (n <= 1 ? `${n} véhicule` : `${n} véhicules`),
      },
    },
    fleet: {
      sectionTitle: 'Notre flotte',
      sectionDesc: 'Choisissez un véhicule et fixez vos dates de début et de fin pour réserver.',
      allFilter: 'Tout',
      priceUnset: 'Prix à définir',
      priceSuffix: 'د.ج',
      perDay: '/ jour',
      availableLabel: 'Disponible',
      unavailableLabel: 'Indisponible',
      bookNow: 'Réserver',
      bookWhatsapp: 'WhatsApp',
      emptyCategory: 'Aucun véhicule dans cette catégorie pour le moment.',
      imageAltFallback: 'Photo du véhicule',
    },
    booking: {
      modalTitle: 'Confirmer la réservation',
      closeLabel: 'Fermer',
      selectVehicleLabel: 'Véhicule sélectionné',
      startDateLabel: 'Date de début',
      endDateLabel: 'Date de fin',
      customerNameLabel: 'Nom complet',
      customerNamePlaceholder: 'Votre nom complet',
      customerPhoneLabel: 'Téléphone ou WhatsApp',
      customerPhonePlaceholder: 'Ex : 05XXXXXXXX',
      noteLabel: 'Remarque (optionnel)',
      notePlaceholder: 'Heure de prise en charge ou précision',
      durationLabel: 'Durée',
      daysUnit: (n) => (n <= 1 ? `${n} jour` : `${n} jours`),
      estimatedTotalLabel: 'Total estimé',
      pricePending: 'Prix communiqué lors de la confirmation',
      submitBtn: 'Envoyer la réservation',
      submittingBtn: 'Envoi en cours...',
      validationName: 'Veuillez saisir votre nom complet.',
      validationPhone: 'Veuillez saisir un numéro de téléphone valide.',
      validationDates: 'Veuillez sélectionner la date de début et de fin.',
      validationOrder: 'La date de fin doit être égale ou postérieure à la date de début.',
      cancelBtn: 'Annuler',
      sheetInfo: 'Votre demande est enregistrée et envoyée vers Google Sheet si le lien est configuré.',
    },
    orderSuccess: {
      title: 'Commande effectuée avec succès',
      subtitle: 'Votre demande de réservation a bien été enregistrée. Retrouvez le récapitulatif ci-dessous.',
      referenceLabel: 'Référence',
      vehicleLabel: 'Véhicule',
      datesLabel: 'Période',
      durationLabel: 'Durée',
      totalLabel: 'Total estimé',
      customerLabel: 'Client',
      phoneLabel: 'Téléphone',
      sheetStatusTitle: 'Statut Google Sheet',
      sheetSent: 'La réservation a été envoyée vers Google Sheet avec succès.',
      sheetNotConfigured: 'Réservation enregistrée localement (aucune URL Google Apps Script configurée).',
      sheetFailed: 'Réservation sauvegardée localement, mais l’envoi vers Google Sheet a échoué pour le moment.',
      whatsappFollowUp: 'Suivre sur WhatsApp (optionnel)',
      backHome: 'Retour à l’accueil',
      newBooking: 'Voir d’autres véhicules',
    },
    login: {
      title: 'Connexion au tableau de bord',
      subtitle: 'Saisissez votre e-mail ou identifiant et votre mot de passe pour gérer les réservations et le site.',
      usernameLabel: 'E-mail ou nom d’utilisateur',
      usernamePlaceholder: 'locationvoiture1dz@gmail.com / admin',
      passwordLabel: 'Mot de passe',
      passwordPlaceholder: 'Votre mot de passe',
      submitBtn: 'Se connecter',
      verifyingBtn: 'Vérification...',
      errorInvalid: 'Identifiant, e-mail ou mot de passe incorrect.',
      errorEmpty: 'Veuillez saisir votre e-mail ou identifiant et votre mot de passe.',
      backToSite: 'Retour au site',
      defaultUserHint: 'Le propriétaire peut se connecter avec son e-mail ou l’identifiant admin (modifiable dans le tableau de bord).',
    },
    contact: {
      title: 'Contact direct',
      description:
        'Pour réserver ou vérifier la disponibilité et les tarifs en (د.ج), contactez-nous sur WhatsApp ou suivez nos réseaux.',
      whatsappBtn: 'Discuter sur WhatsApp',
      socialTitle: 'Réseaux sociaux',
      socialEmpty: 'Aucun lien de réseau social n’est encore configuré.',
      socialConfigureHint: 'Le propriétaire peut les ajouter depuis le tableau de bord.',
      openDashboard: 'Configurer dans le tableau de bord',
    },
    footer: {
      categoriesTitle: 'Catégories',
      socialTitle: 'Réseaux sociaux',
      dashboardLink: 'Tableau de bord',
      rights: (name) => `${name}: Tous droits réservés`,
      socialNone: 'Aucun lien configuré',
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      ariaLabel: 'Contacter sur WhatsApp',
    },
    seo: {
      title: (name) => `${name} | Location de voitures, motos, camions et bus`,
      description: (name) =>
        `Parcourez la flotte ${name} pour la location de voitures, motos, camions et bus avec tarifs en dinar algérien (د.ج). Réservez facilement sur WhatsApp.`,
    },
    whatsappMessages: {
      general: (siteName) =>
        `Bonjour ${siteName}, je souhaite obtenir des informations sur la location de véhicules, la disponibilité et les tarifs en (د.ج).`,
      booking: (siteName, vehicleName, priceLabel) =>
        `Bonjour ${siteName}, je souhaite réserver : ${vehicleName} | Tarif affiché : ${priceLabel}.`,
      bookingOrder: (
        siteName,
        orderId,
        vehicleName,
        startDate,
        endDate,
        days,
        totalLabel,
        customerName
      ) =>
        `Bonjour ${siteName}, voici ma réservation n° ${orderId}.\nNom : ${customerName}\nVéhicule : ${vehicleName}\nDu : ${startDate} au : ${endDate} (${days} jour(s))\nTotal estimé : ${totalLabel}`,
    },
    dashboard: {
      title: 'Tableau de bord',
      subtitle:
        'Gérez les réservations, l’identité, la flotte, les utilisateurs, Google Sheets et vos PDF privés.',
      backToSite: 'Retour au site',
      logoutBtn: 'Déconnexion',
      signedInAs: 'Connecté :',
      roleAdmin: 'Admin',
      roleEmployee: 'Employé',
      privateNotice:
        'Les réglages et réservations sont stockés localement et transmis à Google Sheet dès que le lien est configuré.',
      savedToast: 'Modifications enregistrées et appliquées immédiatement.',
      resetBtn: 'Réinitialiser',
      resetConfirm: 'Confirmer la réinitialisation',
      resetCancel: 'Annuler',
      resetDoneToast: 'Paramètres par défaut restaurés.',
      tabs: {
        bookings: 'Réservations',
        brand: 'Identité',
        contact: 'WhatsApp & Réseaux',
        fleet: 'Flotte & Tarifs',
        sheets: 'Google Sheets',
        users: 'Utilisateurs & Sécurité',
        documents: 'Documents PDF',
      },
      bookings: {
        heading: 'Demandes de réservation',
        desc: 'Toutes les réservations soumises depuis le site apparaissent ici avec leur statut Google Sheet.',
        emptyState: 'Aucune réservation enregistrée pour le moment.',
        colRef: 'Référence',
        colCustomer: 'Client',
        colVehicle: 'Véhicule',
        colDates: 'Dates',
        colTotal: 'Total',
        colSheet: 'Google Sheet',
        colStatus: 'Statut',
        sheetSentLabel: 'Envoyé',
        sheetLocalLabel: 'Local',
        sheetFailedLabel: 'Échec envoi',
        whatsappReply: 'WhatsApp',
        deleteBtn: 'Supprimer',
        statuses: {
          new: 'Nouveau',
          confirmed: 'Confirmé',
          completed: 'Terminé',
          cancelled: 'Annulé',
        },
      },
      users: {
        heading: 'Utilisateurs et sécurité',
        desc: 'Changez votre mot de passe et ajoutez de nouveaux comptes employés.',
        changePasswordHeading: 'Changer votre mot de passe',
        changePasswordDesc: 'Saisissez votre mot de passe actuel puis le nouveau.',
        currentPasswordLabel: 'Mot de passe actuel',
        newPasswordLabel: 'Nouveau mot de passe',
        confirmPasswordLabel: 'Confirmer le mot de passe',
        changePasswordBtn: 'Mettre à jour',
        passwordWrongCurrent: 'Le mot de passe actuel est incorrect.',
        passwordMismatch: 'Les deux nouveaux mots de passe ne correspondent pas.',
        passwordTooShort: 'Le mot de passe doit contenir au moins 4 caractères.',
        passwordChanged: 'Mot de passe modifié avec succès.',
        addUserHeading: 'Ajouter un utilisateur (employé ou admin)',
        addUserDesc: 'Un employé gère les réservations et la flotte; un admin gère l’ensemble du site.',
        usernameLabel: 'Identifiant (sans espaces)',
        usernamePlaceholder: 'Ex : karim',
        emailLabel: 'E-mail (optionnel pour la connexion)',
        emailPlaceholder: 'Ex : name@gmail.com',
        displayNameLabel: 'Nom complet',
        displayNamePlaceholder: 'Ex : Karim Benali',
        roleLabel: 'Rôle',
        roleEmployeeOption: 'Employé (Réservations & Flotte)',
        roleAdminOption: 'Admin (Accès complet)',
        initialPasswordLabel: 'Mot de passe initial',
        addUserBtn: 'Ajouter l’utilisateur',
        userExistsError: 'Cet identifiant existe déjà.',
        userFieldsRequired: 'Veuillez remplir tous les champs correctement.',
        userAddedToast: 'Nouvel utilisateur ajouté avec succès.',
        listHeading: 'Comptes existants',
        deleteUserBtn: 'Supprimer',
        resetUserPassBtn: 'Changer mot de passe',
        newPassPromptLabel: 'Nouveau mot de passe',
        saveNewPassBtn: 'Enregistrer',
        cancelBtn: 'Annuler',
        cannotDeleteSelf: 'Vous ne pouvez pas supprimer votre propre compte connecté.',
        cannotDeleteLastAdmin: 'Au moins un compte administrateur doit rester actif.',
        userPassUpdated: 'Mot de passe utilisateur mis à jour.',
        youBadge: 'Vous',
      },
      brand: {
        heading: 'Identité générale du site',
        desc: 'Le nom du site se met à jour automatiquement dans la navigation, l’accueil, le pied de page, le titre du navigateur, Open Graph et WhatsApp.',
        siteNameLabel: 'Nom commercial du site',
        siteNamePlaceholder: 'location voiture',
        siteNameRequired: 'Veuillez saisir un nom de site.',
        saveBtn: 'Enregistrer l’identité',
        previewTitle: 'Aperçu en temps réel',
        previewNav: 'Barre de navigation',
        previewTab: 'Titre de l’onglet (title)',
        previewOg: 'Partage (og:title)',
        previewWhatsapp: 'Message WhatsApp pré-rempli',
      },
      contact: {
        heading: 'Numéro WhatsApp et réseaux sociaux',
        desc: 'Le numéro WhatsApp alimente le bouton flottant et les boutons de contact.',
        whatsappLabel: 'Numéro WhatsApp (format international sans + ni espaces)',
        whatsappPlaceholder: 'Ex : 213XXXXXXXXX',
        whatsappHint: 'Laissez vide ou saisissez votre numéro réel (ex. 213...).',
        whatsappPreview: 'Lien WhatsApp généré',
        whatsappUnsetNote: 'Aucun numéro défini : le bouton ouvre WhatsApp avec le message pré-rempli.',
        socialsHeading: 'Liens des réseaux sociaux',
        socialsDesc: 'Seuls les réseaux renseignés s’affichent dans la section contact et le pied de page.',
        invalidUrl: 'Veuillez saisir une URL valide commençant par http:// ou https://',
        saveBtn: 'Enregistrer les contacts',
        socialLabels: {
          facebook: 'Facebook',
          instagram: 'Instagram',
          tiktok: 'TikTok',
          youtube: 'YouTube',
          linkedin: 'LinkedIn',
          x: 'X (Twitter)',
        },
      },
      fleet: {
        heading: 'Gestion de la flotte et des prix (د.ج)',
        desc: 'Modifiez les modèles et les tarifs par jour en dinar algérien (د.ج). Un champ vide affiche « 0 د.ج / Prix à définir ».',
        addBtn: 'Ajouter un véhicule',
        nameArLabel: 'Nom (Arabe)',
        nameFrLabel: 'Nom (Français)',
        categoryLabel: 'Catégorie',
        priceLabel: 'Prix / jour (د.ج)',
        pricePlaceholder: 'Vide = Prix à définir',
        imageLabel: 'URL de l’image (optionnel)',
        imagePlaceholder: 'https://...',
        availableToggle: 'Disponible à l’affichage',
        deleteBtn: 'Supprimer',
        saveBtn: 'Enregistrer la flotte',
        defaultNewAr: 'مركبة جديدة (نموذج)',
        defaultNewFr: 'Nouveau véhicule (Modèle)',
        emptyNote: 'Aucun véhicule enregistré. Ajoutez-en un ci-dessus.',
      },
      sheets: {
        heading: 'Liaison Google Sheets & Google Apps Script',
        desc: 'L’URL Web App reçoit automatiquement chaque nouvelle réservation dans votre feuille Google Sheet, sans Google Cloud, Firebase ni OAuth.',
        noCloudBadge: 'Sans Google Cloud ni OAuth',
        sheetUrlLabel: 'Lien Google Sheet',
        sheetUrlPlaceholder: 'https://docs.google.com/spreadsheets/d/...',
        scriptUrlLabel: 'Lien Google Apps Script (Web App URL)',
        scriptUrlPlaceholder: 'https://script.google.com/macros/s/.../exec',
        saveBtn: 'Enregistrer les liens',
        syncBtn: 'Tester la connexion',
        syncingBtn: 'Test en cours...',
        lastSynced: 'Dernier test :',
        neverSynced: 'Jamais testé',
        syncMissingUrl: 'Saisissez d’abord l’URL Google Apps Script pour tester.',
        syncInvalidUrl: 'Veuillez saisir une URL HTTPS valide.',
        syncSuccess: (count) =>
          typeof count === 'number'
            ? `Connexion réussie (${count} enregistrement(s) reçu(s)).`
            : 'Connexion à Google Apps Script réussie.',
        syncError:
          'Impossible de lire la réponse directement (vérifiez le déploiement public JSON).',
        noteText: 'Les liens sont enregistrés localement. Chaque réservation est envoyée en POST vers l’URL Apps Script.',
        snippetTitle: 'Script Google Apps Script prêt à l’emploi',
        snippetDesc: 'Dans Google Sheet : Extensions puis Apps Script, collez ce code, puis Deploy → New deployment → Web app (Anyone).',
        copyCodeBtn: 'Copier le code',
        copiedBtn: 'Copié',
      },
      documents: {
        heading: 'Documents confidentiels du propriétaire (PDF)',
        desc: 'Ces 4 emplacements restent strictement réservés à l’administrateur et n’apparaissent jamais côté visiteur ni employé.',
        ownerOnlyLabel: 'Admin uniquement : invisible aux visiteurs',
        urlLabel: 'Lien du fichier PDF',
        urlPlaceholder: 'https://.../document.pdf',
        uploadBtn: 'Importer un PDF',
        replaceBtn: 'Remplacer',
        previewBtn: 'Ouvrir / Aperçu',
        downloadBtn: 'Télécharger',
        clearBtn: 'Supprimer',
        saveBtn: 'Enregistrer les documents',
        emptyStatus: 'Aucun document',
        fileAttached: 'Fichier PDF enregistré localement',
        urlAttached: 'Lien PDF enregistré',
        fileTooLarge: 'Fichier trop volumineux pour le stockage local (max 1,5 Mo). Utilisez un lien PDF.',
        invalidFileType: 'Veuillez sélectionner uniquement un fichier PDF.',
        invalidUrl: 'Veuillez saisir un lien PDF valide (http:// ou https://).',
        slots: {
          termsAr: {
            title: '1. Conditions de location (Arabe)',
            subtitle: 'Version arabe réservée à l’administration.',
          },
          termsFr: {
            title: '2. Conditions de location (Français)',
            subtitle: 'Version française réservée à l’administration.',
          },
          termsGeneral: {
            title: '3. Conditions de location (Générales)',
            subtitle: 'Annexe ou version générale interne.',
          },
          contract: {
            title: '4. Contrat de location',
            subtitle: 'Modèle de contrat réservé au propriétaire.',
          },
        },
      },
    },
  },
};
