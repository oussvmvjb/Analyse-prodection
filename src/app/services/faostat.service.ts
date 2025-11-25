import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface AfricanCountry {
  id: string;
  name: string;
  nameAr: string;
  flag: string;
  capital: string;
  population: string;
  description: string;
  areaCodeM49: string;
  productionData?: ProductionData[];
}

export interface ProductionData {
  year: number;
  item: string;
  value: number;
  unit: string;
  flag: string;
}

export interface FaostatResponse {
  id: number;
  domainCode: string;
  domain: string;
  areaCodeM49: string;
  area: string;
  elementCode: string;
  element: string;
  itemCodeCPC: string;
  item: string;
  yearCode: string;
  year: number;
  unit: string;
  value: string;
  flag: string;
  flagDescription: string;
  note: string;
  numericValue?: number;
}

@Injectable({
  providedIn: 'root'
})
export class FaostatService {
  
  private apiUrl = 'http://localhost:8080/api/faostat';

  constructor(private http: HttpClient) {}

  // الحصول على جميع الدول الأفريقية مع بيانات الإنتاج
  getAfricanCountries(): Observable<AfricanCountry[]> {
    return this.http.get<FaostatResponse[]>(`${this.apiUrl}/areas`).pipe(
      map(areas => {
        const africanCountries = this.getStaticAfricanCountries();
        return africanCountries.map(country => ({
          ...country,
          areaCodeM49: this.getAreaCodeM49(country.name)
        }));
      })
    );
  }

  // الحصول على بيانات دولة محددة
  getCountryData(countryName: string): Observable<FaostatResponse[]> {
    return this.http.get<FaostatResponse[]>(`${this.apiUrl}/area/${countryName}`);
  }

  // الحصول على بيانات دولة لسنة محددة
  getCountryYearData(countryName: string, year: number): Observable<FaostatResponse[]> {
    return this.http.get<FaostatResponse[]>(`${this.apiUrl}/area/${countryName}/year/${year}`);
  }

  // الحصول على إحصائيات الإنتاج حسب الدولة
  getProductionByArea(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/statistics/area`);
  }

  // الحصول على أعلى 10 دول إنتاجاً
  getTopProducingCountries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/statistics/top-countries`);
  }

  // الحصول على تطور الإنتاج لدولة ومنتج معين
  getProductionTrend(countryName: string, itemName: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/trend/${countryName}/${itemName}`);
  }

  // البحث المتقدم في البيانات
  advancedSearch(params: {
    domain?: string;
    area?: string;
    item?: string;
    year?: number;
    flag?: string;
  }): Observable<FaostatResponse[]> {
    const queryParams = new URLSearchParams();
    
    if (params.domain) queryParams.append('domain', params.domain);
    if (params.area) queryParams.append('area', params.area);
    if (params.item) queryParams.append('item', params.item);
    if (params.year) queryParams.append('year', params.year.toString());
    if (params.flag) queryParams.append('flag', params.flag);

    return this.http.get<FaostatResponse[]>(`${this.apiUrl}/search?${queryParams}`);
  }

  // الحصول على جميع المنتجات الفريدة
  getAllItems(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/items`);
  }

  // الحصول على جميع السنوات الفريدة
  getAllYears(): Observable<number[]> {
    return this.http.get<number[]>(`${this.apiUrl}/years`);
  }

  // الحصول على بيانات دولة مع تحويل القيم الرقمية
  getCountryDataWithNumericValues(countryName: string): Observable<ProductionData[]> {
    return this.getCountryData(countryName).pipe(
      map(data => this.transformToProductionData(data))
    );
  }

  // تحويل بيانات FAOSTAT إلى تنسيق ProductionData
  private transformToProductionData(faostatData: FaostatResponse[]): ProductionData[] {
    return faostatData
      .filter(item => item.value && item.value.trim() !== '')
      .map(item => ({
        year: item.year,
        item: item.item,
        value: this.parseValue(item.value),
        unit: item.unit,
        flag: item.flag
      }))
      .filter(item => item.value !== null);
  }

  // تحليل القيمة الرقمية
  private parseValue(value: string): number {
    if (!value || value.trim() === '') return 0;
    try {
      return parseFloat(value);
    } catch {
      return 0;
    }
  }

  // الحصول على كود M49 للدولة
  private getAreaCodeM49(countryName: string): string {
    const codes: { [key: string]: string } = {
      'Algeria': '012',
      'Egypt': '818',
      'Libya': '434',
      'Morocco': '504',
      'Tunisia': '788',
      'Benin': '204',
      'Burkina Faso': '854',
      'Cape Verde': '132',
      'Ivory Coast': '384',
      'Ghana': '288',
      'Guinea': '324',
      'Guinea-Bissau': '624',
      'Liberia': '430',
      'Mali': '466',
      'Mauritania': '478',
      'Niger': '562',
      'Nigeria': '566',
      'Senegal': '686',
      'Sierra Leone': '694',
      'Togo': '768',
      'Burundi': '108',
      'Comoros': '174',
      'Djibouti': '262',
      'Eritrea': '232',
      'Ethiopia': '231',
      'Kenya': '404',
      'Madagascar': '450',
      'Malawi': '454',
      'Mauritius': '480',
      'Mozambique': '508',
      'Rwanda': '646',
      'Seychelles': '690',
      'Somalia': '706',
      'South Sudan': '728',
      'Sudan': '729',
      'Tanzania': '834',
      'Uganda': '800',
      'Zambia': '894',
      'Zimbabwe': '716',
      'Angola': '024',
      'Cameroon': '120',
      'Central African Republic': '140',
      'Chad': '148',
      'Republic of the Congo': '178',
      'Democratic Republic of the Congo': '180',
      'Equatorial Guinea': '226',
      'Gabon': '266',
      'São Tomé and Príncipe': '678',
      'Botswana': '072',
      'Lesotho': '426',
      'Namibia': '516',
      'South Africa': '710',
      'Eswatini': '748'
    };
    return codes[countryName] || '';
  }

  // البيانات الثابتة للدول الأفريقية (كما كانت)
// في service الخاص بك
private getStaticAfricanCountries(): AfricanCountry[] {
  return [
    // شمال أفريقيا
    {
      id: 'dza',
      name: 'Algeria',
      nameAr: 'الجزائر',
      flag: '🇩🇿',
      capital: 'الجزائر',
      population: '44 مليون',
      description: 'أكبر دولة أفريقية من حيث المساحة، تشتهر بالطاقة والغاز الطبيعي.',
      areaCodeM49: '012'
    },
    {
      id: 'egy',
      name: 'Egypt',
      nameAr: 'مصر',
      flag: '🇪🇬',
      capital: 'القاهرة',
      population: '104 مليون',
      description: 'أحد أقدم الحضارات في العالم، تشتهر بالأهرامات ونهر النيل.',
      areaCodeM49: '818'
    },
    {
      id: 'lby',
      name: 'Libya',
      nameAr: 'ليبيا',
      flag: '🇱🇾',
      capital: 'طرابلس',
      population: '7 مليون',
      description: 'تشتهر باحتياطيات النفط الكبيرة والصحراء الكبرى.',
      areaCodeM49: '434'
    },
    {
      id: 'mar',
      name: 'Morocco',
      nameAr: 'المغرب',
      flag: '🇲🇦',
      capital: 'الرباط',
      population: '37 مليون',
      description: 'تشتهر بالسياحة والثقافة الغنية والزراعة.',
      areaCodeM49: '504'
    },
    {
      id: 'tun',
      name: 'Tunisia',
      nameAr: 'تونس',
      flag: '🇹🇳',
      capital: 'تونس',
      population: '12 مليون',
      description: 'تشتهر بالسياحة البحرية والتراث الثقافي.',
      areaCodeM49: '788'
    },
    {
      id: 'esh',
      name: 'Western Sahara',
      nameAr: 'الصحراء الغربية',
      flag: '🇪🇭',
      capital: 'العيون',
      population: '600 ألف',
      description: 'منطقة متنازع عليها، تشتهر بالصحراء والموارد الطبيعية.',
      areaCodeM49: '732'
    },

    // غرب أفريقيا
    {
      id: 'ben',
      name: 'Benin',
      nameAr: 'بنين',
      flag: '🇧🇯',
      capital: 'بورتو نوفو',
      population: '13 مليون',
      description: 'تشتهر بالتاريخ الغني والثقافة الفودوية.',
      areaCodeM49: '204'
    },
    {
      id: 'bfa',
      name: 'Burkina Faso',
      nameAr: 'بوركينا فاسو',
      flag: '🇧🇫',
      capital: 'واغادوغو',
      population: '22 مليون',
      description: 'دولة حبيسة تشتهر بالزراعة والفنون.',
      areaCodeM49: '854'
    },
    {
      id: 'cpv',
      name: 'Cape Verde',
      nameAr: 'الرأس الأخضر',
      flag: '🇨🇻',
      capital: 'برايا',
      population: '600 ألف',
      description: 'أرخبيل جزر في المحيط الأطلسي، تشتهر بالسياحة.',
      areaCodeM49: '132'
    },
    {
      id: 'civ',
      name: 'Ivory Coast',
      nameAr: 'ساحل العاج',
      flag: '🇨🇮',
      capital: 'ياموسوكرو',
      population: '28 مليون',
      description: 'أكبر منتج للكاكاو في العالم، تشتهر بالتنوع الثقافي.',
      areaCodeM49: '384'
    },
    {
      id: 'gha',
      name: 'Ghana',
      nameAr: 'غانا',
      flag: '🇬🇭',
      capital: 'أكرا',
      population: '32 مليون',
      description: 'تشتهر بالذهب والكاكاو والتاريخ الغني.',
      areaCodeM49: '288'
    },
    {
      id: 'gin',
      name: 'Guinea',
      nameAr: 'غينيا',
      flag: '🇬🇳',
      capital: 'كوناكري',
      population: '13 مليون',
      description: 'غنية بالمعادن خاصة البوكسيت، تشتهر بالطبيعة الخلابة.',
      areaCodeM49: '324'
    },
    {
      id: 'gnb',
      name: 'Guinea-Bissau',
      nameAr: 'غينيا بيساو',
      flag: '🇬🇼',
      capital: 'بيساو',
      population: '2 مليون',
      description: 'تشتهر بالجزر والتنوع البيولوجي.',
      areaCodeM49: '624'
    },
    {
      id: 'lbr',
      name: 'Liberia',
      nameAr: 'ليبيريا',
      flag: '🇱🇷',
      capital: 'مونروفيا',
      population: '5 مليون',
      description: 'أسسها العبيد المحررون من أمريكا، تشتهر بالغابات.',
      areaCodeM49: '430'
    },
    {
      id: 'mli',
      name: 'Mali',
      nameAr: 'مالي',
      flag: '🇲🇱',
      capital: 'باماكو',
      population: '21 مليون',
      description: 'تشتهر بتاريخها العريق وإمبراطورية مالي القديمة.',
      areaCodeM49: '466'
    },
    {
      id: 'mrt',
      name: 'Mauritania',
      nameAr: 'موريتانيا',
      flag: '🇲🇷',
      capital: 'نواكشوط',
      population: '4.5 مليون',
      description: 'تشتهر بالصحراء الشاسعة والثروة السمكية.',
      areaCodeM49: '478'
    },
    {
      id: 'ner',
      name: 'Niger',
      nameAr: 'النيجر',
      flag: '🇳🇪',
      capital: 'نيامي',
      population: '25 مليون',
      description: 'دولة حبيسة تشتهر باليورانيوم والطبيعة الصحراوية.',
      areaCodeM49: '562'
    },
    {
      id: 'nga',
      name: 'Nigeria',
      nameAr: 'نيجيريا',
      flag: '🇳🇬',
      capital: 'أبوجا',
      population: '216 مليون',
      description: 'أكثر دولة أفريقية سكاناً، تشتهر بالنفط والثقافة الغنية.',
      areaCodeM49: '566'
    },
    {
      id: 'sen',
      name: 'Senegal',
      nameAr: 'السنغال',
      flag: '🇸🇳',
      capital: 'داكار',
      population: '17 مليون',
      description: 'تشتهر بالسياحة والموسيقى والثقافة الفرنسية الأفريقية.',
      areaCodeM49: '686'
    },
    {
      id: 'sle',
      name: 'Sierra Leone',
      nameAr: 'سيراليون',
      flag: '🇸🇱',
      capital: 'فريتاون',
      population: '8 مليون',
      description: 'تشتهر بالماس والشواطئ الجميلة.',
      areaCodeM49: '694'
    },
    {
      id: 'tgo',
      name: 'Togo',
      nameAr: 'توغو',
      flag: '🇹🇬',
      capital: 'لومي',
      population: '8 مليون',
      description: 'تشتهر بالمنتجعات السياحية والثقافة المتنوعة.',
      areaCodeM49: '768'
    },

    // شرق أفريقيا
    {
      id: 'bdi',
      name: 'Burundi',
      nameAr: 'بوروندي',
      flag: '🇧🇮',
      capital: 'غيتهغا',
      population: '12 مليون',
      description: 'دولة حبيسة تشتهر بالشاي والقهوة والطبيعة.',
      areaCodeM49: '108'
    },
    {
      id: 'com',
      name: 'Comoros',
      nameAr: 'جزر القمر',
      flag: '🇰🇲',
      capital: 'موروني',
      population: '900 ألف',
      description: 'أرخبيل جزر، تشتهر بالزراعة العطرية والسياحة.',
      areaCodeM49: '174'
    },
    {
      id: 'dji',
      name: 'Djibouti',
      nameAr: 'جيبوتي',
      flag: '🇩🇯',
      capital: 'جيبوتي',
      population: '1 مليون',
      description: 'تشتهر بموقعها الاستراتيجي على باب المندب.',
      areaCodeM49: '262'
    },
    {
      id: 'eri',
      name: 'Eritrea',
      nameAr: 'إريتريا',
      flag: '🇪🇷',
      capital: 'أسمرة',
      population: '3.6 مليون',
      description: 'تشتهر بالهندسة المعمارية الإيطالية والمناظر الطبيعية.',
      areaCodeM49: '232'
    },
    {
      id: 'eth',
      name: 'Ethiopia',
      nameAr: 'إثيوبيا',
      flag: '🇪🇹',
      capital: 'أديس أبابا',
      population: '123 مليون',
      description: 'موطن القهوة، تشتهر بالتاريخ العريق والطبيعة.',
      areaCodeM49: '231'
    },
    {
      id: 'ken',
      name: 'Kenya',
      nameAr: 'كينيا',
      flag: '🇰🇪',
      capital: 'نيروبي',
      population: '55 مليون',
      description: 'تشتهر بالحياة البرية والسياحة البيئية.',
      areaCodeM49: '404'
    },
    {
      id: 'mdg',
      name: 'Madagascar',
      nameAr: 'مدغشقر',
      flag: '🇲🇬',
      capital: 'أنتاناناريفو',
      population: '29 مليون',
      description: 'رابع أكبر جزيرة في العالم، تشتهر بالتنوع البيولوجي الفريد.',
      areaCodeM49: '450'
    },
    {
      id: 'mwi',
      name: 'Malawi',
      nameAr: 'مالاوي',
      flag: '🇲🇼',
      capital: 'ليلونغوي',
      population: '20 مليون',
      description: 'تشتهر ببحيرة مالاوي والطبيعة الخلابة.',
      areaCodeM49: '454'
    },
    {
      id: 'mus',
      name: 'Mauritius',
      nameAr: 'موريشيوس',
      flag: '🇲🇺',
      capital: 'بورت لويس',
      population: '1.3 مليون',
      description: 'جزيرة سياحية، تشتهر بالشواطئ والمنتجعات الفاخرة.',
      areaCodeM49: '480'
    },
    {
      id: 'moz',
      name: 'Mozambique',
      nameAr: 'موزمبيق',
      flag: '🇲🇿',
      capital: 'مابوتو',
      population: '32 مليون',
      description: 'تشتهر بالسواحل الطويلة والثروة السمكية.',
      areaCodeM49: '508'
    },
    {
      id: 'rwa',
      name: 'Rwanda',
      nameAr: 'رواندا',
      flag: '🇷🇼',
      capital: 'كيغالي',
      population: '13 مليون',
      description: 'تشتهر بالجبال والغوريلا والنهضة الاقتصادية.',
      areaCodeM49: '646'
    },
    {
      id: 'syc',
      name: 'Seychelles',
      nameAr: 'سيشل',
      flag: '🇸🇨',
      capital: 'فيكتوريا',
      population: '100 ألف',
      description: 'أرخبيل جزر، تشتهر بالسياحة الفاخرة والشواطئ.',
      areaCodeM49: '690'
    },
    {
      id: 'som',
      name: 'Somalia',
      nameAr: 'الصومال',
      flag: '🇸🇴',
      capital: 'مقديشو',
      population: '17 مليون',
      description: 'تشتهر بموقعها على القرن الأفريقي والسواحل الطويلة.',
      areaCodeM49: '706'
    },
    {
      id: 'ssd',
      name: 'South Sudan',
      nameAr: 'جنوب السودان',
      flag: '🇸🇸',
      capital: 'جوبا',
      population: '11 مليون',
      description: 'أحدث دولة في أفريقيا، تشتهر بالنفط والطبيعة.',
      areaCodeM49: '728'
    },
    {
      id: 'sdn',
      name: 'Sudan',
      nameAr: 'السودان',
      flag: '🇸🇩',
      capital: 'الخرطوم',
      population: '46 مليون',
      description: 'ثالث أكبر دولة أفريقية، تشتهر بنهر النيل والزراعة.',
      areaCodeM49: '729'
    },
    {
      id: 'tza',
      name: 'Tanzania',
      nameAr: 'تنزانيا',
      flag: '🇹🇿',
      capital: 'دودوما',
      population: '63 مليون',
      description: 'تشتهر بجبل كليمنجارو والمتنزهات الوطنية.',
      areaCodeM49: '834'
    },
    {
      id: 'uga',
      name: 'Uganda',
      nameAr: 'أوغندا',
      flag: '🇺🇬',
      capital: 'كامبالا',
      population: '47 مليون',
      description: 'تشتهر بالبحيرات والغوريلا والطبيعة الخضراء.',
      areaCodeM49: '800'
    },
    {
      id: 'zmb',
      name: 'Zambia',
      nameAr: 'زامبيا',
      flag: '🇿🇲',
      capital: 'لوساكا',
      population: '19 مليون',
      description: 'تشتهر بشلالات فيكتوريا والنحاس.',
      areaCodeM49: '894'
    },
    {
      id: 'zwe',
      name: 'Zimbabwe',
      nameAr: 'زيمبابوي',
      flag: '🇿🇼',
      capital: 'هراري',
      population: '15 مليون',
      description: 'تشتهر بالمعالم التاريخية والطبيعة.',
      areaCodeM49: '716'
    },

    // وسط أفريقيا
    {
      id: 'ago',
      name: 'Angola',
      nameAr: 'أنغولا',
      flag: '🇦🇴',
      capital: 'لواندا',
      population: '36 مليون',
      description: 'تشتهر بالنفط والماس والطبيعة المتنوعة.',
      areaCodeM49: '024'
    },
    {
      id: 'cmr',
      name: 'Cameroon',
      nameAr: 'الكاميرون',
      flag: '🇨🇲',
      capital: 'ياوندي',
      population: '27 مليون',
      description: 'تشتهر بالتنوع الثقافي واللغوي والطبيعة.',
      areaCodeM49: '120'
    },
    {
      id: 'caf',
      name: 'Central African Republic',
      nameAr: 'جمهورية أفريقيا الوسطى',
      flag: '🇨🇫',
      capital: 'بانغي',
      population: '5 مليون',
      description: 'تشتهر بالغابات والموارد الطبيعية.',
      areaCodeM49: '140'
    },
    {
      id: 'tcd',
      name: 'Chad',
      nameAr: 'تشاد',
      flag: '🇹🇩',
      capital: 'انجمينا',
      population: '17 مليون',
      description: 'دولة حبيسة تشتهر بالصحراء والبحيرة.',
      areaCodeM49: '148'
    },
    {
      id: 'cog',
      name: 'Republic of the Congo',
      nameAr: 'جمهورية الكونغو',
      flag: '🇨🇬',
      capital: 'برازافيل',
      population: '6 مليون',
      description: 'تشتهر بالنفط والغابات المطيرة.',
      areaCodeM49: '178'
    },
    {
      id: 'cod',
      name: 'Democratic Republic of the Congo',
      nameAr: 'جمهورية الكونغو الديمقراطية',
      flag: '🇨🇩',
      capital: 'كينشاسا',
      population: '102 مليون',
      description: 'ثاني أكبر دولة أفريقية، غنية بالمعادن والموارد.',
      areaCodeM49: '180'
    },
    {
      id: 'gnq',
      name: 'Equatorial Guinea',
      nameAr: 'غينيا الاستوائية',
      flag: '🇬🇶',
      capital: 'مالابو',
      population: '1.5 مليون',
      description: 'تشتهر بالنفط والغاز الطبيعي.',
      areaCodeM49: '226'
    },
    {
      id: 'gab',
      name: 'Gabon',
      nameAr: 'الغابون',
      flag: '🇬🇦',
      capital: 'ليبرفيل',
      population: '2 مليون',
      description: 'تشتهر بالنفط والغابات والحياة البرية.',
      areaCodeM49: '266'
    },
    {
      id: 'stp',
      name: 'São Tomé and Príncipe',
      nameAr: 'ساو تومي وبرينسيبي',
      flag: '🇸🇹',
      capital: 'ساو تومي',
      population: '200 ألف',
      description: 'أرخبيل جزر، تشتهر بالشواطئ والطبيعة.',
      areaCodeM49: '678'
    },

    // جنوب أفريقيا
    {
      id: 'bwa',
      name: 'Botswana',
      nameAr: 'بوتسوانا',
      flag: '🇧🇼',
      capital: 'غابورون',
      population: '2.4 مليون',
      description: 'تشتهر بالماس والحياة البرية ودلتا أوكافانغو.',
      areaCodeM49: '072'
    },
    {
      id: 'lso',
      name: 'Lesotho',
      nameAr: 'ليسوتو',
      flag: '🇱🇸',
      capital: 'ماسيرو',
      population: '2 مليون',
      description: 'دولة داخل جنوب أفريقيا، تشتهر بالجبال والطبيعة.',
      areaCodeM49: '426'
    },
    {
      id: 'nam',
      name: 'Namibia',
      nameAr: 'ناميبيا',
      flag: '🇳🇦',
      capital: 'ويندهوك',
      population: '2.5 مليون',
      description: 'تشتهر بالصحراء والحياة البرية والشواطئ.',
      areaCodeM49: '516'
    },
    {
      id: 'zaf',
      name: 'South Africa',
      nameAr: 'جنوب أفريقيا',
      flag: '🇿🇦',
      capital: 'بريتوريا',
      population: '60 مليون',
      description: 'الأكثر تطوراً في أفريقيا، تشتهر بالتعدين والسياحة.',
      areaCodeM49: '710'
    },
    {
      id: 'swz',
      name: 'Eswatini',
      nameAr: 'إسواتيني',
      flag: '🇸🇿',
      capital: 'مبابان',
      population: '1.2 مليون',
      description: 'مملكة صغيرة، تشتهر بالثقافة التقليدية والطبيعة.',
      areaCodeM49: '748'
    }
  ];
}
}