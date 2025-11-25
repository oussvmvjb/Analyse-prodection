// services/countries.service.ts
import { Injectable } from '@angular/core';

export interface AfricanCountry {
  id: string;
  name: string;
  nameAr: string;
  flag: string;
  capital: string;
  population: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class MapService {
  
  getAfricanCountries(): AfricanCountry[] {
    return [
      // شمال أفريقيا
      {
        id: 'dza',
        name: 'Algeria',
        nameAr: 'الجزائر',
        flag: '🇩🇿',
        capital: 'الجزائر',
        population: '44 مليون',
        description: 'أكبر دولة أفريقية من حيث المساحة، تشتهر بالطاقة والغاز الطبيعي.'
      },
      {
        id: 'egy',
        name: 'Egypt',
        nameAr: 'مصر',
        flag: '🇪🇬',
        capital: 'القاهرة',
        population: '104 مليون',
        description: 'أحد أقدم الحضارات في العالم، تشتهر بالأهرامات ونهر النيل.'
      },
      {
        id: 'lby',
        name: 'Libya',
        nameAr: 'ليبيا',
        flag: '🇱🇾',
        capital: 'طرابلس',
        population: '7 مليون',
        description: 'تشتهر باحتياطيات النفط الكبيرة والصحراء الكبرى.'
      },
      {
        id: 'mar',
        name: 'Morocco',
        nameAr: 'المغرب',
        flag: '🇲🇦',
        capital: 'الرباط',
        population: '37 مليون',
        description: 'تشتهر بالسياحة والثقافة الغنية والزراعة.'
      },
      {
        id: 'tun',
        name: 'Tunisia',
        nameAr: 'تونس',
        flag: '🇹🇳',
        capital: 'تونس',
        population: '12 مليون',
        description: 'تشتهر بالسياحة البحرية والتراث الثقافي.'
      },
      {
        id: 'esh',
        name: 'Western Sahara',
        nameAr: 'الصحراء الغربية',
        flag: '🇪🇭',
        capital: 'العيون',
        population: '600 ألف',
        description: 'منطقة متنازع عليها، تشتهر بالصحراء والموارد الطبيعية.'
      },

      // غرب أفريقيا
      {
        id: 'ben',
        name: 'Benin',
        nameAr: 'بنين',
        flag: '🇧🇯',
        capital: 'بورتو نوفو',
        population: '13 مليون',
        description: 'تشتهر بالتاريخ الغني والثقافة الفودوية.'
      },
      {
        id: 'bfa',
        name: 'Burkina Faso',
        nameAr: 'بوركينا فاسو',
        flag: '🇧🇫',
        capital: 'واغادوغو',
        population: '22 مليون',
        description: 'دولة حبيسة تشتهر بالزراعة والفنون.'
      },
      {
        id: 'cpv',
        name: 'Cape Verde',
        nameAr: 'الرأس الأخضر',
        flag: '🇨🇻',
        capital: 'برايا',
        population: '600 ألف',
        description: 'أرخبيل جزر في المحيط الأطلسي، تشتهر بالسياحة.'
      },
      {
        id: 'civ',
        name: 'Ivory Coast',
        nameAr: 'ساحل العاج',
        flag: '🇨🇮',
        capital: 'ياموسوكرو',
        population: '28 مليون',
        description: 'أكبر منتج للكاكاو في العالم، تشتهر بالتنوع الثقافي.'
      },
      {
        id: 'gha',
        name: 'Ghana',
        nameAr: 'غانا',
        flag: '🇬🇭',
        capital: 'أكرا',
        population: '32 مليون',
        description: 'تشتهر بالذهب والكاكاو والتاريخ الغني.'
      },
      {
        id: 'gin',
        name: 'Guinea',
        nameAr: 'غينيا',
        flag: '🇬🇳',
        capital: 'كوناكري',
        population: '13 مليون',
        description: 'غنية بالمعادن خاصة البوكسيت، تشتهر بالطبيعة الخلابة.'
      },
      {
        id: 'gnb',
        name: 'Guinea-Bissau',
        nameAr: 'غينيا بيساو',
        flag: '🇬🇼',
        capital: 'بيساو',
        population: '2 مليون',
        description: 'تشتهر بالجزر والتنوع البيولوجي.'
      },
      {
        id: 'lbr',
        name: 'Liberia',
        nameAr: 'ليبيريا',
        flag: '🇱🇷',
        capital: 'مونروفيا',
        population: '5 مليون',
        description: 'أسسها العبيد المحررون من أمريكا، تشتهر بالغابات.'
      },
      {
        id: 'mli',
        name: 'Mali',
        nameAr: 'مالي',
        flag: '🇲🇱',
        capital: 'باماكو',
        population: '21 مليون',
        description: 'تشتهر بتاريخها العريق وإمبراطورية مالي القديمة.'
      },
      {
        id: 'mrt',
        name: 'Mauritania',
        nameAr: 'موريتانيا',
        flag: '🇲🇷',
        capital: 'نواكشوط',
        population: '4.5 مليون',
        description: 'تشتهر بالصحراء الشاسعة والثروة السمكية.'
      },
      {
        id: 'ner',
        name: 'Niger',
        nameAr: 'النيجر',
        flag: '🇳🇪',
        capital: 'نيامي',
        population: '25 مليون',
        description: 'دولة حبيسة تشتهر باليورانيوم والطبيعة الصحراوية.'
      },
      {
        id: 'nga',
        name: 'Nigeria',
        nameAr: 'نيجيريا',
        flag: '🇳🇬',
        capital: 'أبوجا',
        population: '216 مليون',
        description: 'أكثر دولة أفريقية سكاناً، تشتهر بالنفط والثقافة الغنية.'
      },
      {
        id: 'sen',
        name: 'Senegal',
        nameAr: 'السنغال',
        flag: '🇸🇳',
        capital: 'داكار',
        population: '17 مليون',
        description: 'تشتهر بالسياحة والموسيقى والثقافة الفرنسية الأفريقية.'
      },
      {
        id: 'sle',
        name: 'Sierra Leone',
        nameAr: 'سيراليون',
        flag: '🇸🇱',
        capital: 'فريتاون',
        population: '8 مليون',
        description: 'تشتهر بالماس والشواطئ الجميلة.'
      },
      {
        id: 'tgo',
        name: 'Togo',
        nameAr: 'توغو',
        flag: '🇹🇬',
        capital: 'لومي',
        population: '8 مليون',
        description: 'تشتهر بالمنتجعات السياحية والثقافة المتنوعة.'
      },

      // شرق أفريقيا
      {
        id: 'bdi',
        name: 'Burundi',
        nameAr: 'بوروندي',
        flag: '🇧🇮',
        capital: 'غيتهغا',
        population: '12 مليون',
        description: 'دولة حبيسة تشتهر بالشاي والقهوة والطبيعة.'
      },
      {
        id: 'com',
        name: 'Comoros',
        nameAr: 'جزر القمر',
        flag: '🇰🇲',
        capital: 'موروني',
        population: '900 ألف',
        description: 'أرخبيل جزر، تشتهر بالزراعة العطرية والسياحة.'
      },
      {
        id: 'dji',
        name: 'Djibouti',
        nameAr: 'جيبوتي',
        flag: '🇩🇯',
        capital: 'جيبوتي',
        population: '1 مليون',
        description: 'تشتهر بموقعها الاستراتيجي على باب المندب.'
      },
      {
        id: 'eri',
        name: 'Eritrea',
        nameAr: 'إريتريا',
        flag: '🇪🇷',
        capital: 'أسمرة',
        population: '3.6 مليون',
        description: 'تشتهر بالهندسة المعمارية الإيطالية والمناظر الطبيعية.'
      },
      {
        id: 'eth',
        name: 'Ethiopia',
        nameAr: 'إثيوبيا',
        flag: '🇪🇹',
        capital: 'أديس أبابا',
        population: '123 مليون',
        description: 'موطن القهوة، تشتهر بالتاريخ العريق والطبيعة.'
      },
      {
        id: 'ken',
        name: 'Kenya',
        nameAr: 'كينيا',
        flag: '🇰🇪',
        capital: 'نيروبي',
        population: '55 مليون',
        description: 'تشتهر بالحياة البرية والسياحة البيئية.'
      },
      {
        id: 'mdg',
        name: 'Madagascar',
        nameAr: 'مدغشقر',
        flag: '🇲🇬',
        capital: 'أنتاناناريفو',
        population: '29 مليون',
        description: 'رابع أكبر جزيرة في العالم، تشتهر بالتنوع البيولوجي الفريد.'
      },
      {
        id: 'mwi',
        name: 'Malawi',
        nameAr: 'مالاوي',
        flag: '🇲🇼',
        capital: 'ليلونغوي',
        population: '20 مليون',
        description: 'تشتهر ببحيرة مالاوي والطبيعة الخلابة.'
      },
      {
        id: 'mus',
        name: 'Mauritius',
        nameAr: 'موريشيوس',
        flag: '🇲🇺',
        capital: 'بورت لويس',
        population: '1.3 مليون',
        description: 'جزيرة سياحية، تشتهر بالشواطئ والمنتجعات الفاخرة.'
      },
      {
        id: 'moz',
        name: 'Mozambique',
        nameAr: 'موزمبيق',
        flag: '🇲🇿',
        capital: 'مابوتو',
        population: '32 مليون',
        description: 'تشتهر بالسواحل الطويلة والثروة السمكية.'
      },
      {
        id: 'rwa',
        name: 'Rwanda',
        nameAr: 'رواندا',
        flag: '🇷🇼',
        capital: 'كيغالي',
        population: '13 مليون',
        description: 'تشتهر بالجبال والغوريلا والنهضة الاقتصادية.'
      },
      {
        id: 'syc',
        name: 'Seychelles',
        nameAr: 'سيشل',
        flag: '🇸🇨',
        capital: 'فيكتوريا',
        population: '100 ألف',
        description: 'أرخبيل جزر، تشتهر بالسياحة الفاخرة والشواطئ.'
      },
      {
        id: 'som',
        name: 'Somalia',
        nameAr: 'الصومال',
        flag: '🇸🇴',
        capital: 'مقديشو',
        population: '17 مليون',
        description: 'تشتهر بموقعها على القرن الأفريقي والسواحل الطويلة.'
      },
      {
        id: 'ssd',
        name: 'South Sudan',
        nameAr: 'جنوب السودان',
        flag: '🇸🇸',
        capital: 'جوبا',
        population: '11 مليون',
        description: 'أحدث دولة في أفريقيا، تشتهر بالنفط والطبيعة.'
      },
      {
        id: 'sdn',
        name: 'Sudan',
        nameAr: 'السودان',
        flag: '🇸🇩',
        capital: 'الخرطوم',
        population: '46 مليون',
        description: 'ثالث أكبر دولة أفريقية، تشتهر بنهر النيل والزراعة.'
      },
      {
        id: 'tza',
        name: 'Tanzania',
        nameAr: 'تنزانيا',
        flag: '🇹🇿',
        capital: 'دودوما',
        population: '63 مليون',
        description: 'تشتهر بجبل كليمنجارو والمتنزهات الوطنية.'
      },
      {
        id: 'uga',
        name: 'Uganda',
        nameAr: 'أوغندا',
        flag: '🇺🇬',
        capital: 'كامبالا',
        population: '47 مليون',
        description: 'تشتهر بالبحيرات والغوريلا والطبيعة الخضراء.'
      },
      {
        id: 'zmb',
        name: 'Zambia',
        nameAr: 'زامبيا',
        flag: '🇿🇲',
        capital: 'لوساكا',
        population: '19 مليون',
        description: 'تشتهر بشلالات فيكتوريا والنحاس.'
      },
      {
        id: 'zwe',
        name: 'Zimbabwe',
        nameAr: 'زيمبابوي',
        flag: '🇿🇼',
        capital: 'هراري',
        population: '15 مليون',
        description: 'تشتهر بالمعالم التاريخية والطبيعة.'
      },

      // وسط أفريقيا
      {
        id: 'ago',
        name: 'Angola',
        nameAr: 'أنغولا',
        flag: '🇦🇴',
        capital: 'لواندا',
        population: '36 مليون',
        description: 'تشتهر بالنفط والماس والطبيعة المتنوعة.'
      },
      {
        id: 'cmr',
        name: 'Cameroon',
        nameAr: 'الكاميرون',
        flag: '🇨🇲',
        capital: 'ياوندي',
        population: '27 مليون',
        description: 'تشتهر بالتنوع الثقافي واللغوي والطبيعة.'
      },
      {
        id: 'caf',
        name: 'Central African Republic',
        nameAr: 'جمهورية أفريقيا الوسطى',
        flag: '🇨🇫',
        capital: 'بانغي',
        population: '5 مليون',
        description: 'تشتهر بالغابات والموارد الطبيعية.'
      },
      {
        id: 'tcd',
        name: 'Chad',
        nameAr: 'تشاد',
        flag: '🇹🇩',
        capital: 'انجمينا',
        population: '17 مليون',
        description: 'دولة حبيسة تشتهر بالصحراء والبحيرة.'
      },
      {
        id: 'cog',
        name: 'Republic of the Congo',
        nameAr: 'جمهورية الكونغو',
        flag: '🇨🇬',
        capital: 'برازافيل',
        population: '6 مليون',
        description: 'تشتهر بالنفط والغابات المطيرة.'
      },
      {
        id: 'cod',
        name: 'Democratic Republic of the Congo',
        nameAr: 'جمهورية الكونغو الديمقراطية',
        flag: '🇨🇩',
        capital: 'كينشاسا',
        population: '102 مليون',
        description: 'ثاني أكبر دولة أفريقية، غنية بالمعادن والموارد.'
      },
      {
        id: 'gnq',
        name: 'Equatorial Guinea',
        nameAr: 'غينيا الاستوائية',
        flag: '🇬🇶',
        capital: 'مالابو',
        population: '1.5 مليون',
        description: 'تشتهر بالنفط والغاز الطبيعي.'
      },
      {
        id: 'gab',
        name: 'Gabon',
        nameAr: 'الغابون',
        flag: '🇬🇦',
        capital: 'ليبرفيل',
        population: '2 مليون',
        description: 'تشتهر بالنفط والغابات والحياة البرية.'
      },
      {
        id: 'stp',
        name: 'São Tomé and Príncipe',
        nameAr: 'ساو تومي وبرينسيبي',
        flag: '🇸🇹',
        capital: 'ساو تومي',
        population: '200 ألف',
        description: 'أرخبيل جزر، تشتهر بالشواطئ والطبيعة.'
      },

      // جنوب أفريقيا
      {
        id: 'bwa',
        name: 'Botswana',
        nameAr: 'بوتسوانا',
        flag: '🇧🇼',
        capital: 'غابورون',
        population: '2.4 مليون',
        description: 'تشتهر بالماس والحياة البرية ودلتا أوكافانغو.'
      },
      {
        id: 'lso',
        name: 'Lesotho',
        nameAr: 'ليسوتو',
        flag: '🇱🇸',
        capital: 'ماسيرو',
        population: '2 مليون',
        description: 'دولة داخل جنوب أفريقيا، تشتهر بالجبال والطبيعة.'
      },
      {
        id: 'nam',
        name: 'Namibia',
        nameAr: 'ناميبيا',
        flag: '🇳🇦',
        capital: 'ويندهوك',
        population: '2.5 مليون',
        description: 'تشتهر بالصحراء والحياة البرية والشواطئ.'
      },
      {
        id: 'zaf',
        name: 'South Africa',
        nameAr: 'جنوب أفريقيا',
        flag: '🇿🇦',
        capital: 'بريتوريا',
        population: '60 مليون',
        description: 'الأكثر تطوراً في أفريقيا، تشتهر بالتعدين والسياحة.'
      },
      {
        id: 'swz',
        name: 'Eswatini',
        nameAr: 'إسواتيني',
        flag: '🇸🇿',
        capital: 'مبابان',
        population: '1.2 مليون',
        description: 'مملكة صغيرة، تشتهر بالثقافة التقليدية والطبيعة.'
      }
    ];
  }
}