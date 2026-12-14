(function(){
  'use strict';
  const KEY='timbang-dulu-gabungan-draf-v1';
  const TEXT_SIZE_KEY='timbang-dulu-teks-besar-v1';
  const PORTABLE_FORMAT='timbang-dulu-portable-v1';
  const LEGACY={utama:'timbang-dulu-draf-v1',lab:'timbang-dulu-lab-draf-v1'};
  let mode='cepat';
  let entryMode='contoh';
  let priceBasis='mitra';
  let guideActive=false;
  let guideStep=1;
  let guideReturnMode='cepat';
  const ids=['profile','price','lowPrice','offerCount','aName','aReceived','aTotalMethod','aTotal','aInstallment','aBalloon','aExtra','aMonths','aPattern','bName','bReceived','bTotalMethod','bTotal','bInstallment','bBalloon','bExtra','bMonths','bPattern','harvestKg','harvestMonths','productionCost','householdCost','openingCash','costMode','calendarMode','startMonth','aFeeMonth','aFeeDay','bFeeMonth','bFeeDay'];
  const newIds=['offerCount','aTotalMethod','aInstallment','bTotalMethod','bInstallment','aBalloon','bBalloon'];
  const checkIds=['aFeesConfirmed','aScheduleConfirmed','bFeesConfirmed','bScheduleConfirmed','aNetConfirmed','bNetConfirmed','aTermsConfirmed','bTermsConfirmed'];
  const newCheckIds=['aNetConfirmed','bNetConfirmed','aTermsConfirmed','bTermsConfirmed'];
  const defaults={profile:'sawit',price:'3.428',lowPrice:'2.500',offerCount:'two',aName:'Tawaran A (simulasi)',aReceived:'3.000.000',aTotalMethod:'total',aTotal:'4.200.000',aInstallment:'',aBalloon:'0',aExtra:'0',aMonths:'6',aPattern:'akhir',bName:'Tawaran B (simulasi)',bReceived:'3.000.000',bTotalMethod:'total',bTotal:'3.090.000',bInstallment:'',bBalloon:'0',bExtra:'0',bMonths:'6',bPattern:'akhir',harvestKg:'',harvestMonths:'6',productionCost:'0',householdCost:'0',openingCash:'0',costMode:'rata',calendarMode:'bulanan',startMonth:'',aFeeMonth:'',aFeeDay:'',bFeeMonth:'',bFeeDay:''};
  const scheduleKeys=['income','a','b','production','household','incomeDay','expenseDay','aDay','bDay'];
  const emptySchedule=()=>Object.fromEntries(scheduleKeys.map(key=>[key,[]]));
  let scheduleState=emptySchedule();
  let paymentSchedules={a:[],b:[]};
  let paymentEditorSignatures={a:'',b:''};
  let editorSignature='';
  const profiles={
    sawit:{name:'Sawit',unit:'kg TBS',per:'kg',price:'Harga sawit yang diterima, Rp/kg',low:'Jika harga sawit turun, Rp/kg',quantity:'Perkiraan panen sawit, kg',cost:'Biaya kebun selama periode, Rp',hint:'Angka awal hanya contoh. Gunakan harga pada nota penjualan untuk hitungan Anda.',note:'TBS berarti tandan buah segar sawit. Angka kilogram setara memakai nilai jual kotor, bukan laba.',intro:'Harga contoh sawit berbeda menurut kelompok dan periode. Kilogram setara dihitung dari nilai jual kotor, bukan laba.'},
    padi:{name:'Padi',unit:'kg gabah',per:'kg',price:'Harga gabah yang diterima, Rp/kg',low:'Jika harga gabah turun, Rp/kg',quantity:'Perkiraan panen gabah, kg',cost:'Biaya tanam sampai panen, Rp',hint:'Isi harga transaksi Anda sendiri. Gunakan mutu gabah yang sama.',note:'Harga dan jumlah panen harus memakai mutu gabah yang sama. Tidak ada harga contoh.',intro:'Profil padi belum diuji bersama pengguna lapangan. Isi harga gabah yang benar-benar Anda terima.'},
    karet:{name:'Karet',unit:'kg bokar',per:'kg',price:'Harga karet yang diterima, Rp/kg',low:'Jika harga karet turun, Rp/kg',quantity:'Perkiraan penjualan karet, kg',cost:'Biaya kebun dan pengolahan, Rp',hint:'Isi harga transaksi Anda sendiri. Bokar berarti bahan olah karet.',note:'Gunakan mutu karet yang sama pada harga dan jumlah penjualan. Tidak ada harga contoh.',intro:'Profil karet belum diuji bersama pengguna lapangan. Masukkan harga sesuai mutu karet yang Anda jual.'},
    nelayan:{name:'Nelayan',unit:'perjalanan',per:'perjalanan',price:'Nilai jual seluruh tangkapan per perjalanan, Rp',low:'Jika nilai jual per perjalanan turun, Rp',quantity:'Perkiraan jumlah perjalanan melaut',cost:'Total BBM, es, logistik, dan bagi hasil selama periode, Rp',hint:'Jumlahkan nilai jual semua jenis ikan dalam satu perjalanan, bukan harga per kg.',note:'Angka perjalanan setara memakai penjualan kotor, bukan laba. Masukkan biaya melaut pada perkiraan uang tersisa.',intro:'Profil nelayan belum diuji bersama pengguna lapangan. Satu perjalanan memakai nilai jual kotor seluruh tangkapan, bukan laba.'}
  };
  const $=id=>document.getElementById(id);
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const rupiah=value=>(value<0?'-Rp':'Rp')+Math.round(Math.abs(value)).toLocaleString('id-ID');
  const harga=value=>'Rp'+new Intl.NumberFormat('id-ID',{maximumFractionDigits:2}).format(value);
  const profile=()=>profiles[$('profile').value]||profiles.sawit;
  const kg=value=>profile().per==='perjalanan'?new Intl.NumberFormat('id-ID',{maximumFractionDigits:2,minimumFractionDigits:2}).format(value)+' perjalanan':Math.round(value).toLocaleString('id-ID')+' '+profile().unit;
  const actualQuantity=value=>new Intl.NumberFormat('id-ID',{maximumFractionDigits:2}).format(value)+' '+profile().unit;
  function updateProfile(){
    const p=profile();
    document.body.dataset.profile=$('profile').value;
    $('priceLabel').textContent=p.price;$('lowPriceLabel').textContent=p.low+' (opsional)';$('quantityLabel').textContent=p.quantity;$('costLabel').textContent=p.cost;
    $('price-hint').textContent=p.hint;$('profileNote').textContent=p.note;$('profileIntro').textContent=p.intro;
    $('sawitSource').hidden=$('profile').value!=='sawit';
    $('sawitExamples').hidden=$('profile').value!=='sawit'||entryMode!=='contoh';
    $('otherCommoditySource').hidden=$('profile').value==='sawit';
    for(const kind of ['padi','karet','nelayan'])$(kind+'Source').hidden=$('profile').value!==kind;
    $('sheetFoot').textContent=p.note+' Angka setara bukan ukuran kemampuan membayar. Periksa rincian tertulis dan status penyedia.';
    updateModeText();
  }

  function updateModeText(){
    if(!$('app-title'))return;
    const sawit=$('profile').value==='sawit';
    const two=$('offerCount').value==='two';
    $('modeEyebrow').textContent=mode==='cepat'?(sawit?'SAWIT':profile().name.toUpperCase()):'ANALISIS LANJUTAN · SAWIT, PADI, KARET, NELAYAN';
    $('app-title').textContent=mode==='cepat'?(two?(sawit?'Bandingkan biaya dua tawaran dalam kilogram hasil sawit.':'Bandingkan biaya dua tawaran dengan hasil usaha Anda.'):'Lihat biaya satu tawaran dalam hasil usaha Anda.'):'Periksa biaya dan jadwal uang masuk serta pembayaran.';
    $('modeIntro').textContent=mode==='cepat'?'Masukkan nilai jual dan rincian tertulis '+(two?'dua tawaran':'satu tawaran')+'. Semua hitungan berlangsung di perangkat ini.':'Pilih jenis usaha, isi tawaran, lalu periksa kapan uang masuk dan pembayaran dilakukan.';
    $('introWarning').textContent=sawit?(entryMode==='contoh'?'Angka awal sawit hanya contoh.':entryMode==='lama'?'Sumber angka dari simpanan lama belum tercatat.':'Gunakan angka dari penjualan dan dokumen tawaran Anda.'):'Profil ini belum diuji di lapangan.';
    $('modeStatus').textContent=mode==='cepat'?'Mode cepat menampilkan biaya '+(two?'dua tawaran':'satu tawaran')+'. Jadwal pembayaran ada di Analisis Lanjutan.':'Isi jadwal uang masuk dan pembayaran hingga 12 bulan.';
    $('sheetProfileStatus').textContent=sawit?'TIMBANG DULU · SAWIT':'PROFIL '+profile().name.toUpperCase()+' · BELUM DIUJI DI LAPANGAN';
  }

  function setMode(next){
    if(guideActive){guideActive=false;renderGuide()}
    mode=next==='lab'?'lab':'cepat';
    document.body.dataset.mode=mode;
    $('quickMode').setAttribute('aria-pressed',String(mode==='cepat'));
    $('labMode').setAttribute('aria-pressed',String(mode==='lab'));
    $('quickMode').classList.toggle('secondary',mode!=='cepat');
    $('labMode').classList.toggle('secondary',mode!=='lab');
    updateModeText();
    try{
      const url=new URL(location.href);
      if(mode==='lab')url.searchParams.set('mode','lab');else url.searchParams.delete('mode');
      history.replaceState(null,'',url);
    }catch{}
  }
  function helpTopic(topic, apply){
    const messages={
      one:'Pilih satu tawaran. Salin uang diterima, seluruh pembayaran, biaya lain, dan lama pinjaman dari dokumen. Angka contoh harus diganti dengan angka Anda.',
      variable:'Pada Tawaran A, pilih “Cicilan berbeda tiap bulan”. Isi lama pinjaman, lalu salin setiap cicilan dan pelunasan akhir dari jadwal tertulis.',
      print:'Periksa sumber angka dan hasil. Jika seluruh isian valid, tekan “Cetak / simpan PDF” untuk membuat Lembar Terang.'
    };
    if(!Object.prototype.hasOwnProperty.call(messages,topic))return;
    let clearedExample=false;
    if(apply){
      if(guideActive){guideActive=false;renderGuide()}
      if(topic!=='print'&&entryMode==='contoh'){
        if(!isUntouchedExample(values())&&!window.confirm('Angka contoh yang sudah Anda ubah akan dikosongkan untuk memulai isian pribadi. Simpanan di browser tetap ada. Lanjut?'))return;
        useOwnNumbers();
        clearedExample=true;
      }
      if(topic==='one'){$('offerCount').value='one';calculate()}
      if(topic==='variable'){$('aTotalMethod').value='jadwal';calculate()}
    }
    $('quickHelpStatus').textContent=(clearedExample?'Angka contoh sudah dikosongkan. Mulai dari nilai jual dan rincian tawaran Anda. ':'')+messages[topic]+(apply&&entryMode==='lama'?' Periksa sumber angka dari simpanan lama.':'');
    document.querySelectorAll('.quick-help-actions button').forEach(button=>button.setAttribute('aria-pressed',String(button.id==='help'+(topic==='one'?'One':topic==='variable'?'Variable':'Print'))));
    const target=apply?(clearedExample?'price':topic==='one'?'aReceived':topic==='variable'?'aTotalMethod':'print'):'quickHelp';
    $(target).scrollIntoView({behavior:'smooth',block:'center'});
    if(apply)$(target).focus({preventScroll:true});
  }
  const guideStages={
    1:{title:'Isi usaha dan nilai jual',hint:'Pilih jenis usaha, lalu tulis harga atau nilai jual yang Anda terima. Uji harga turun boleh dikosongkan.'},
    2:{title:'Salin tawaran',hint:'Pilih satu atau dua tawaran. Isi uang diterima, pembayaran, biaya lain, dan lama pinjaman.'},
    3:{title:'Periksa hasil',hint:'Buka “Dari mana hasil ini?” untuk melihat rumus. Periksa hal yang belum tertulis sebelum memutuskan.'}
  };
  function renderGuide(){
    document.body.dataset.guide=guideActive?String(guideStep):'off';
    $('guideLaunch').hidden=guideActive;
    $('guideBar').hidden=!guideActive;
    if(!guideActive)return;
    $('guideStepCount').textContent='Langkah '+guideStep+' dari 3';
    $('guideStepTitle').textContent=guideStages[guideStep].title;
    $('guideStepHint').textContent=guideStages[guideStep].hint;
    $('guideBack').hidden=guideStep===1;
    $('guideNext').hidden=guideStep===3;
    $('guideNext').textContent=guideStep===2?'Lihat hasil':'Lanjut';
    $('guideMessage').textContent='';
  }
  function guideError(message,id){
    $('guideMessage').textContent=message;
    if(id){markInvalid(id);$(id).focus()}
  }
  function advanceGuide(){
    if(guideStep===1){
      const price=parseAmount($('price').value,true),low=$('lowPrice').value.trim()===''?null:parseAmount($('lowPrice').value,true);
      if(!Number.isFinite(price)||price<=0){guideError('Isi nilai jual per satuan lebih dari nol. Contoh penulisan: 3.428 atau 3.428,13.','price');return}
      if(low!==null&&(!Number.isFinite(low)||low<0||low>price)){guideError('Jika diisi, angka uji turun harus dari 0 sampai nilai jual awal.','lowPrice');return}
    }else if(guideStep===2){
      if(!calculate()){
        const first=$('errors').querySelector('li');
        guideError(first?'Periksa tawaran: '+first.textContent:'Periksa angka tawaran.');
        document.querySelector('.offer-card .invalid')?.focus();
        return;
      }
    }else return;
    guideStep++;
    renderGuide();
    window.scrollTo({top:0,behavior:'instant'});
  }
  function exitGuide(){
    guideActive=false;
    renderGuide();
    setMode(guideReturnMode);
    calculate();
    $('guideLaunch').scrollIntoView({block:'start'});
  }

  // Support Indonesian thousands and decimal separators without letting
  // 3.000.000 silently become 3, as an HTML number input can do.
  function parseAmount(raw,decimal=false){
    const s=String(raw).trim().replace(/\s+/g,'').replace(/^Rp/i,'');
    if(!s||!/^[0-9.,]+$/.test(s))return NaN;
    if(/^\d+$/.test(s))return Number(s);
    if(/^\d{1,3}([.,]\d{3})+$/.test(s))return Number(s.replace(/[.,]/g,''));
    if(decimal){
      const match=s.match(/^(\d+|\d{1,3}(?:[.,]\d{3})+)[.,](\d{1,2})$/);
      if(match)return Number(match[1].replace(/[.,]/g,'')+'.'+match[2]);
    }
    return NaN;
  }

  function values(){const result={};ids.forEach(id=>{result[id]=$(id).value.trim()});result.priceBasis=priceBasis;result.checks=Object.fromEntries(checkIds.map(id=>[id,$(id)?.checked===true]));result.schedule=Object.fromEntries(scheduleKeys.map(kind=>[kind,[...scheduleState[kind]]]));result.paymentSchedules={a:[...paymentSchedules.a],b:[...paymentSchedules.b]};return result}
  function applyValues(data,nextEntryMode='sendiri'){entryMode=nextEntryMode;ids.forEach(id=>{$(id).value=Object.prototype.hasOwnProperty.call(data,id)&&typeof data[id]==='string'?data[id]:defaults[id]});priceBasis=nextEntryMode==='contoh'?(data.priceBasis==='apkasindo'&&$('price').value==='3.085'?'apkasindo':$('price').value===defaults.price?'mitra':'manual'):nextEntryMode==='lama'?'unknown':'manual';checkIds.forEach(id=>{if($(id))$(id).checked=data.checks?.[id]===true});scheduleState=emptySchedule();if(data.schedule&&typeof data.schedule==='object')for(const kind of scheduleKeys)if(Array.isArray(data.schedule[kind]))scheduleState[kind]=data.schedule[kind].slice(0,12).map(value=>typeof value==='string'?value:'');paymentSchedules={a:[],b:[]};for(const kind of ['a','b'])if(Array.isArray(data.paymentSchedules?.[kind]))paymentSchedules[kind]=data.paymentSchedules[kind].slice(0,120).map(value=>typeof value==='string'?value:'');paymentEditorSignatures={a:'',b:''};editorSignature='';updateProfile();calculate();if(guideActive){guideStep=1;renderGuide()}}
  function clearInvalid(){document.querySelectorAll('.invalid').forEach(element=>{element.classList.remove('invalid');element.removeAttribute('aria-invalid')})}
  function markInvalid(id){$(id).classList.add('invalid');$(id).setAttribute('aria-invalid','true')}
  function number(data,id,label,errors,{decimal=false,zero=false,integer=false}={}){
    const n=parseAmount(data[id],decimal);
    if(!Number.isFinite(n)||(zero?n<0:n<=0)||(integer&&!Number.isInteger(n))){errors.push(label+' harus berupa angka '+(zero?'nol atau lebih.':'lebih dari nol.'));markInvalid(id);return NaN}
    return n;
  }
  function updateOfferControls(data){
    const two=data.offerCount==='two';
    document.body.dataset.offerCount=two?'two':'one';
    for(const prefix of ['a','b']){
      const installment=data[prefix+'TotalMethod']==='cicilan';
      const variable=data[prefix+'TotalMethod']==='jadwal';
      const card=document.querySelector('[data-offer="'+prefix+'"]');
      card.querySelector('.total-field').hidden=installment||variable;
      card.querySelector('.installment-field').hidden=!installment;
      card.querySelector('.payment-schedule-field').hidden=!variable;
      card.querySelector('[for="'+prefix+'Pattern"]').parentElement.hidden=installment||variable;
      const amount=parseAmount(data[prefix+'Installment']),months=parseAmount(data[prefix+'Months']);
      $(prefix+'DerivedTotal').textContent=installment&&Number.isFinite(amount)&&Number.isInteger(months)&&months>0?rupiah(amount)+' × '+months+' bulan = '+rupiah(amount*months):'Isi cicilan dan lama pinjaman untuk melihat total.';
      renderPaymentEditor(prefix,months,variable,data[prefix+'Balloon']);
    }
    updateModeText();
  }
  function renderPaymentEditor(prefix,months,active,balloonRaw){
    const host=$(prefix+'PaymentEditor');
    if(!active){host.replaceChildren();paymentEditorSignatures[prefix]='';return}
    if(!Number.isInteger(months)||months<1||months>120){host.innerHTML='<p class="schedule-hint">Isi lama pinjaman 1–120 bulan lebih dulu.</p>';paymentEditorSignatures[prefix]='';$(prefix+'ScheduleTotal').textContent='';return}
    if(paymentEditorSignatures[prefix]!==String(months)){
      host.innerHTML=Array.from({length:months},(_,index)=>'<label class="payment-month"><span>Bulan '+(index+1)+'</span><input data-payment="'+prefix+'" data-month="'+(index+1)+'" inputmode="numeric" autocomplete="off" aria-label="Cicilan tawaran '+prefix.toUpperCase()+' bulan '+(index+1)+'" value="'+escapeHtml(paymentSchedules[prefix][index]||'')+'" placeholder="0"></label>').join('');
      paymentEditorSignatures[prefix]=String(months);
    }
    const amounts=Array.from({length:months},(_,index)=>parseAmount(paymentSchedules[prefix][index]||''));
    const balloon=parseAmount(balloonRaw);
    const complete=amounts.every(value=>Number.isFinite(value)&&value>=0)&&Number.isFinite(balloon)&&balloon>=0;
    $(prefix+'ScheduleTotal').textContent=complete?'Cicilan '+rupiah(amounts.reduce((sum,value)=>sum+value,0))+' + pelunasan akhir '+rupiah(balloon)+' = total '+rupiah(amounts.reduce((sum,value)=>sum+value,balloon)):'Isi setiap bulan, termasuk 0 bila tidak ada pembayaran.';
  }
  function readOffer(data,prefix,label,errors){
    const received=number(data,prefix+'Received','Uang yang diterima '+label,errors);
    const totalMethod=['cicilan','jadwal'].includes(data[prefix+'TotalMethod'])?data[prefix+'TotalMethod']:'total';
    const extra=number(data,prefix+'Extra','Biaya terpisah '+label,errors,{zero:true});
    const months=number(data,prefix+'Months','Lama pinjaman '+label,errors,{integer:true});
    if(Number.isFinite(months)&&months>120){errors.push('Lama pinjaman '+label+' harus paling banyak 120 bulan.');markInvalid(prefix+'Months')}
    const installment=totalMethod==='cicilan'?number(data,prefix+'Installment','Cicilan tetap '+label,errors):null;
    const balloon=totalMethod==='jadwal'?number(data,prefix+'Balloon','Pelunasan akhir '+label,errors,{zero:true}):0;
    let monthly=[];
    if(totalMethod==='jadwal'&&Number.isInteger(months)&&months>=1&&months<=120){
      for(let index=0;index<months;index++){
        const input=$(prefix+'PaymentEditor').querySelector('[data-month="'+(index+1)+'"]');
        const raw=paymentSchedules[prefix][index];
        const amount=parseAmount(raw===undefined?'':raw);
        if(!Number.isFinite(amount)||amount<0||!Number.isSafeInteger(amount)){
          errors.push('Isi cicilan tawaran '+label+' bulan '+(index+1)+' dengan angka rupiah 0 atau lebih dari jadwal tertulis.');
          input?.classList.add('invalid');input?.setAttribute('aria-invalid','true');monthly=[];break;
        }
        monthly.push(amount);
      }
    }
    const total=totalMethod==='cicilan'?installment*months:totalMethod==='jadwal'&&monthly.length===months?monthly.reduce((sum,value)=>sum+value,balloon):totalMethod==='jadwal'?NaN:number(data,prefix+'Total','Total pembayaran '+label,errors,{zero:true});
    if(Number.isFinite(total)&&!Number.isSafeInteger(total)){errors.push('Total pembayaran '+label+' terlalu besar untuk dihitung dengan aman.');markInvalid(prefix+(totalMethod==='cicilan'?'Installment':totalMethod==='jadwal'?'Balloon':'Total'))}
    if(Number.isFinite(received)&&Number.isFinite(total)&&Number.isFinite(extra)&&total+extra<received){errors.push('Total kewajiban '+label+' tidak boleh kurang dari uang bersih diterima.');markInvalid(prefix+(totalMethod==='cicilan'?'Installment':totalMethod==='jadwal'?'Balloon':'Total'))}
    return {name:data[prefix+'Name']||label,received,total,extra,months,totalMethod,installment,balloon,monthly,pattern:totalMethod==='total'?data[prefix+'Pattern']:'bulanan',feeMonth:data[prefix+'FeeMonth'],feeDay:data[prefix+'FeeDay'],cost:total+extra-received};
  }
  function isDefault(data){return ids.every(id=>data[id]===defaults[id])&&checkIds.every(id=>!data.checks[id])&&scheduleKeys.every(kind=>scheduleState[kind].every(value=>!value))&&['a','b'].every(kind=>paymentSchedules[kind].every(value=>!value))}
  function isUntouchedExample(data){return priceBasis==='apkasindo'&&data.price==='3.085'?isDefault({...data,price:defaults.price}):priceBasis==='mitra'&&isDefault(data)}
  function priceOrigin(data){
    if(data.profile!=='sawit')return entryMode==='sendiri'?'Harga atau nilai jual dari isian pengguna; belum diverifikasi.':'Sumber harga atau nilai jual perlu diperiksa.';
    if(entryMode==='contoh'&&priceBasis==='mitra'&&data.price===defaults.price)return 'Contoh penetapan mitra swadaya Kalteng, 100% tenera, 16–30 September 2026; InfoSAWIT; dibulatkan.';
    if(entryMode==='contoh'&&priceBasis==='apkasindo'&&data.price==='3.085')return 'Contoh petani swadaya Kalteng, 5–11 Oktober 2026; SawitSetara mengutip APKASINDO; dokumen asli belum diperiksa.';
    return entryMode==='lama'?'Sumber harga simpanan lama belum tercatat.':'Harga dari isian pengguna; cocokkan dengan nota penjualan.';
  }
  function updateNumberSource(data){
    const sample=entryMode==='contoh',own=entryMode==='sendiri',modified=sample&&!isUntouchedExample(data);
    $('sampleNumbers').setAttribute('aria-pressed',String(sample));
    $('ownNumbers').setAttribute('aria-pressed',String(own));
    $('sampleNumbers').classList.toggle('secondary',!sample);
    $('ownNumbers').classList.toggle('secondary',!own);
    $('numberSourceStatus').textContent=sample?(modified?'Simulasi contoh telah diubah. Sebagian angka mungkin masih contoh; pilih “Pakai angka saya” untuk mengosongkan semuanya.':'Simulasi contoh: '+(priceBasis==='apkasindo'?'harga petani swadaya Oktober 2026 menurut SawitSetara':'harga penetapan mitra swadaya September 2026 menurut InfoSAWIT')+' dan dua tawaran rekaan. Bukan tawaran Anda.'):own?'Isian Anda sendiri. Salin semua angka dari transaksi dan dokumen tawaran; aplikasi tidak memverifikasinya.':'Isian dari versi lama. Sumber angkanya tidak tercatat; periksa setiap angka sebelum memakai hasil.';
    const sawit=data.profile==='sawit';
    const mitra=sawit&&sample&&priceBasis==='mitra'&&data.price===defaults.price;
    const apkasindo=sawit&&sample&&priceBasis==='apkasindo'&&data.price==='3.085';
    $('priceProvenance').firstChild.textContent=mitra?'Contoh Rp3.428/kg dibulatkan dari harga penetapan mitra swadaya Kalteng, 100% tenera, 16–30 September 2026. Bukan harga transaksi semua petani atau harga hari ini. ':apkasindo?'Contoh Rp3.085/kg untuk petani swadaya Kalteng, 5–11 Oktober 2026, dikutip SawitSetara dari pemeringkatan APKASINDO. Dokumen ranking asli belum diperiksa. Bukan harga transaksi Anda atau harga hari ini. ':sawit&&sample?'Harga contoh telah diubah. Nilai yang tampil berasal dari isian Anda; bukan pembaruan harga resmi. ':sawit&&own?'Harga berasal dari isian Anda. Cocokkan dengan nota penjualan; aplikasi tidak memeriksanya. ':sawit?'Sumber harga dari simpanan lama tidak tercatat. Periksa nilainya sebelum memakai hasil. ':own?'Tidak ada harga contoh untuk profil ini. Nilai jual berasal dari isian Anda dan belum diverifikasi. ':'Tidak ada harga contoh untuk profil ini. Periksa asal nilai jual yang dimasukkan. ';
    $('priceSourceLink').hidden=!(mitra||apkasindo);
    if(mitra||apkasindo){$('priceSourceLink').href=apkasindo?'https://www.sawitsetara.co/artikel/Harga%20TBS/harga-tbs-sawit-nasional-5-11-oktober-2026-rata-rata-plasma-rp3-527-per-kg':'https://kalimantan.infosawit.com/2026/10/09/harga-tbs-sawit-kalteng-turun-pelemahan-cpo-dan-kernel-tekan-pendapatan-pekebun/';$('priceSourceLink').textContent=apkasindo?'Baca laporan SawitSetara':'Baca laporan InfoSAWIT'}
    $('sawitExamples').hidden=!sawit||!sample;
    $('exampleMitra').setAttribute('aria-pressed',String(mitra));
    $('examplePetani').setAttribute('aria-pressed',String(apkasindo));
    $('sheetLabel').textContent=sample?(modified?'SIMULASI CONTOH YANG DIUBAH':apkasindo?'SIMULASI CONTOH PETANI SWADAYA':'SIMULASI CONTOH MITRA SWADAYA'):own?'ISIAN PENGGUNA — BELUM DIVERIFIKASI':'ISIAN VERSI LAMA — SUMBER ANGKA BELUM DIKETAHUI';
    if(data.profile==='sawit'){
      $('price-hint').textContent=sample?profiles.sawit.hint:own?'Isi harga per kg yang benar-benar Anda terima sesuai nota penjualan.':'Periksa asal harga ini; simpanan lama tidak mencatat pilihan sumber angka.';
      $('profileIntro').textContent=sample?profiles.sawit.intro:own?'Kilogram setara dihitung dari nilai jual kotor yang Anda masukkan, bukan laba.':'Periksa sumber angka dari simpanan lama sebelum memakai hasil.';
    }
    updateModeText();
  }
  function ownBlank(profileId){
    return {...defaults,profile:profileId,price:'',lowPrice:'',offerCount:'one',aName:'Tawaran A',aReceived:'',aTotal:'',aInstallment:'',aBalloon:'0',aExtra:'0',aMonths:'',aPattern:'lain',bName:'Tawaran B',bReceived:'',bTotal:'',bInstallment:'',bBalloon:'0',bExtra:'0',bMonths:'',bPattern:'lain'};
  }
  function useOwnNumbers(profileId=$('profile').value){
    if(entryMode==='sendiri'&&profileId===$('profile').value)return;
    applyValues(ownBlank(profileId),'sendiri');
    setDraftStatus('Angka contoh dikosongkan. Mulai dari satu tawaran; tambah tawaran kedua jika ada. Simpanan di browser tidak berubah.');
    $('price').focus();
  }
  function useSampleNumbers(){
    if(entryMode==='contoh'&&priceBasis==='mitra'&&isDefault(values()))return;
    if(!window.confirm('Pulihkan seluruh angka contoh dan ganti isian yang sedang tampil? Simpanan di browser tidak berubah.'))return;
    applyValues(defaults,'contoh');
    setDraftStatus('Simulasi contoh dipulihkan. Simpanan di browser tidak berubah.');
  }
  function usePriceExample(basis){
    if(entryMode!=='contoh'||$('profile').value!=='sawit')return;
    priceBasis=basis==='apkasindo'?'apkasindo':'mitra';
    $('price').value=priceBasis==='apkasindo'?'3.085':defaults.price;
    calculate();
  }
  function patternLabel(value){return value==='akhir'?'lunas di akhir':value==='bulanan'?'angsuran bulanan':'pola belum jelas'}
  function row(label,value){return '<div class="sheet-row"><strong>'+escapeHtml(label)+'</strong><span>'+value+'</span></div>'}

  function renderOffer(offer,price,max,index){
    const ratio=max>0?Math.max(0,Math.min(100,offer.cost/price/max*100)):0;
    const cls=index?'offer-result b':'offer-result';
    return '<div class="'+cls+'"><div class="offer-result-head"><h3>'+escapeHtml(offer.name)+'</h3><span>'+escapeHtml(String(offer.months))+' bulan</span></div><div class="big">'+kg(offer.cost/price)+'</div><p class="desc">nilai jual kotor yang setara dengan biaya pinjaman saja</p><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:'+ratio.toFixed(1)+'%"></div></div><p class="details">Diterima '+rupiah(offer.received)+' · harus dibayar '+rupiah(offer.total+offer.extra)+' · selisih biaya '+rupiah(offer.cost)+'<br>'+patternLabel(offer.pattern)+'</p></div>';
  }
  function renderCalculation(offers,price,comparable){
    const lines=offers.map(offer=>'<div class="calculation-line"><strong>'+escapeHtml(offer.name)+'</strong><p>Uang diterima '+rupiah(offer.received)+'; seluruh pembayaran '+rupiah(offer.total)+'; biaya lain '+rupiah(offer.extra)+'.</p>'+(offer.totalMethod==='cicilan'?'<p>Total dihitung dari cicilan tetap: '+rupiah(offer.installment)+' × '+offer.months+' bulan = '+rupiah(offer.total)+'. Berlaku hanya bila setiap cicilan sama dan tidak ada pelunasan akhir tambahan.</p>':offer.totalMethod==='jadwal'?'<p>Total dihitung dari '+offer.months+' cicilan dalam jadwal ('+rupiah(offer.total-offer.balloon)+') + pelunasan akhir tambahan '+rupiah(offer.balloon)+' = '+rupiah(offer.total)+'.</p>':'')+'<p>Biaya pinjaman = '+rupiah(offer.total)+' + '+rupiah(offer.extra)+' − '+rupiah(offer.received)+' = <b>'+rupiah(offer.cost)+'</b>.</p><p>Setara hasil jual kotor = '+rupiah(offer.cost)+' ÷ '+harga(price)+' per '+profile().per+' = <b>'+kg(offer.cost/price)+'</b>.</p></div>').join('');
    const comparisonNote=offers.length===1?'Hanya satu tawaran yang diperiksa.':comparable?'Perbandingan langsung dapat ditampilkan karena uang diterima, lama pinjaman, dan cara membayar sama.':'Perbandingan langsung ditahan karena uang diterima, lama pinjaman, atau cara membayar berbeda.';
    $('calculationExplanation').innerHTML=lines+'<p class="calculation-note">Hasil '+(profile().per==='perjalanan'?'dibulatkan sampai dua angka desimal':'kilogram dibulatkan ke bilangan bulat')+' untuk tampilan. '+comparisonNote+' Ini setara nilai jual kotor, bukan hasil bersih atau ukuran kemampuan membayar.</p>';
    $('calculationDetails').hidden=false;
  }
  function cashCell(label,value){return '<div class="cash-cell"><span>'+label+'</span><b>'+rupiah(value)+'</b></div>'}
  function renderCashflow(offers,price,lowPrice,data,harvest,period,production,household){
    if(harvest===null){$('cashflow').innerHTML='<div class="cashflow"><h3>Perkiraan uang tersisa (opsional)</h3><p>Isi perkiraan panen atau jumlah perjalanan untuk melihat sisa setelah biaya usaha, kebutuhan rumah tangga, dan pembayaran pinjaman.</p></div>';return}
    const net=harvest*price-production-household,netLow=lowPrice===null?null:harvest*lowPrice-production-household;
    const lines=offers.map((o,i)=>{
      if(o.pattern!=='akhir'||o.months!==period)return '<p>Tawaran '+(i?'B':'A')+': jadwalnya tidak sama dengan periode perhitungan atau dibayar bertahap; sisa kas tidak dihitung.</p>';
      return '<p>Tawaran '+(i?'B':'A')+': sisa perkiraan setelah seluruh kewajiban <b>'+rupiah(net-o.total-o.extra)+'</b>'+(netLow===null?'':'; bila nilai jual turun <b>'+rupiah(netLow-o.total-o.extra)+'</b>')+'.</p>';
    }).join('');
    $('cashflow').innerHTML='<div class="cashflow"><h3>Perkiraan uang tersisa</h3><div class="cash-numbers">'+cashCell('Penjualan setelah biaya dan kebutuhan',net)+(netLow===null?'':cashCell('Jika nilai jual turun',netLow))+'</div>'+lines+'<p>Ini bukan penilaian kelayakan. Panen, perjalanan, dan biaya adalah perkiraan Anda; utang lain, waktu pembayaran, serta biaya tak terduga belum dihitung.</p></div>';
  }
  function scheduleMessage(message){
    $('scheduleResults').innerHTML='<p class="schedule-message">'+escapeHtml(message)+'</p>';
    $('simpleCalendar').innerHTML='<h3>Kalender bayar sederhana</h3><p>'+escapeHtml(message)+'</p>';
    $('sheetContent').querySelector('.schedule-warning-row')?.remove();
    $('sheetContent').insertAdjacentHTML('beforeend','<div class="sheet-row schedule-warning-row"><strong>Jadwal kas</strong><span>Belum dapat dihitung: '+escapeHtml(message)+'</span></div>');
  }
  function buildScheduleEditor(period,offers,data,production,household){
    if(!Number.isInteger(period)||period<1||period>12){$('scheduleEditor').innerHTML='';editorSignature='';return}
    const signature=[period,profile().unit,data.costMode,data.calendarMode,production,household,...offers.map(o=>[o.months,o.pattern,o.total,o.totalMethod,o.balloon,o.monthly.join(',')].join(':'))].join('|');
    if(signature===editorSignature)return;
    editorSignature=signature;
    const inputCell=(kind,month,label,inputmode='numeric')=>'<input data-schedule="'+kind+'" data-month="'+month+'" inputmode="'+inputmode+'" aria-label="'+label+' bulan '+month+'" value="'+escapeHtml(scheduleState[kind][month-1]||'')+'" placeholder="0">';
    const paymentCell=(offer,kind,month)=>month>offer.months?'<span class="schedule-auto">—</span>':offer.pattern==='akhir'?'<span class="schedule-auto">'+rupiah(month===offer.months?offer.total:0)+'</span>':offer.totalMethod==='cicilan'?'<span class="schedule-auto">'+rupiah(offer.installment)+'</span>':offer.totalMethod==='jadwal'?'<span class="schedule-auto">'+rupiah(offer.monthly[month-1]+(month===offer.months?offer.balloon:0))+'</span>':inputCell(kind,month,'Pembayaran tawaran '+kind.toUpperCase());
    const evenPart=(total,index)=>{const each=Math.floor(total/period);return index===period-1?total-each*(period-1):each};
    const detailed=data.costMode==='rinci',dated=data.calendarMode==='bertanggal';
    const headers=['Bulan','Hasil ('+profile().unit+')','Biaya usaha, Rp','Rumah tangga, Rp',...offers.map((_,index)=>'Bayar '+(index?'B':'A')+', Rp')];
    if(dated)headers.push('Hari hasil','Hari biaya',...offers.map((_,index)=>'Hari bayar '+(index?'B':'A')));
    const rows=Array.from({length:period},(_,index)=>{
      const month=index+1;
      let cells='<th scope="row">'+month+'</th><td>'+inputCell('income',month,'Hasil','decimal')+'</td>';
      cells+='<td>'+(detailed?inputCell('production',month,'Biaya usaha'):'<span class="schedule-auto">'+rupiah(evenPart(production,index))+'</span>')+'</td>';
      cells+='<td>'+(detailed?inputCell('household',month,'Kebutuhan rumah tangga'):'<span class="schedule-auto">'+rupiah(evenPart(household,index))+'</span>')+'</td>';
      cells+=offers.map((offer,index)=>'<td>'+paymentCell(offer,index?'b':'a',month)+'</td>').join('');
      if(dated)cells+='<td>'+inputCell('incomeDay',month,'Hari hasil masuk')+'</td><td>'+inputCell('expenseDay',month,'Hari biaya keluar')+'</td>'+offers.map((_,index)=>'<td>'+inputCell(index?'bDay':'aDay',month,'Hari pembayaran '+(index?'B':'A'))+'</td>').join('');
      return '<tr>'+cells+'</tr>';
    }).join('');
    $('scheduleEditor').innerHTML='<div class="schedule-table-wrap"><table class="schedule-table"><thead><tr>'+headers.map(label=>'<th>'+escapeHtml(label)+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
  }
  function paymentPlan(offer,kind,period){
    const label='tawaran '+kind.toUpperCase();
    if(offer.months>period)return {error:'Lama pinjaman '+label+' melebihi periode yang diisi.'};
    let principal;
    if(offer.pattern==='akhir')principal=Array.from({length:period},(_,index)=>index+1===offer.months?offer.total:0);
    else if(offer.totalMethod==='cicilan')principal=Array.from({length:period},(_,index)=>index<offer.months?offer.installment:0);
    else if(offer.totalMethod==='jadwal')principal=Array.from({length:period},(_,index)=>index<offer.months?offer.monthly[index]+(index===offer.months-1?offer.balloon:0):0);
    else{
      principal=[];
      for(let index=0;index<offer.months;index++){
        const raw=scheduleState[kind][index];
        if(raw===undefined||raw.trim()==='')return {error:'Isi pembayaran '+label+' bulan '+(index+1)+' dari jadwal tertulis; gunakan 0 bila tidak ada.'};
        const amount=parseAmount(raw);
        if(!Number.isFinite(amount)||amount<0)return {error:'Pembayaran '+label+' bulan '+(index+1)+' harus angka rupiah nol atau lebih.'};
        principal.push(amount);
      }
      if(Math.abs(principal.reduce((sum,value)=>sum+value,0)-offer.total)>1)return {error:'Jumlah pembayaran '+label+' harus sama dengan total pembayaran '+rupiah(offer.total)+'; biaya terpisah dicatat sendiri.'};
      principal=principal.concat(Array(period-offer.months).fill(0));
    }
    const fee=Array(period).fill(0);
    let initialFee=0,feeMonth=null;
    if(offer.extra>0){
      if(!/^(0|[1-9]|1[0-2])$/.test(offer.feeMonth))return {error:'Pilih kapan biaya terpisah '+label+' dibayar.'};
      feeMonth=Number(offer.feeMonth);
      if(feeMonth>period)return {error:'Bulan biaya terpisah '+label+' harus berada dalam periode perhitungan.'};
      if(feeMonth===0)initialFee=offer.extra;
      else fee[feeMonth-1]=offer.extra;
    }
    return {principal,fee,initialFee,feeMonth,values:principal.map((value,index)=>value+fee[index]),error:null};
  }
  function readDay(raw,monthIndex,startMonth,label){
    if(!/^(?:[1-9]|[12][0-9]|3[01])$/.test(raw||''))throw Error('Isi hari '+label+' bulan '+(monthIndex+1)+' dengan angka 1–31.');
    const [year,month]=startMonth.split('-').map(Number);
    const target=new Date(Date.UTC(year,month-1+monthIndex,1));
    const date=new Date(Date.UTC(year,month-1+monthIndex,Number(raw)));
    if(date.getUTCMonth()!==target.getUTCMonth()||date.getUTCFullYear()!==target.getUTCFullYear())throw Error('Hari '+label+' bulan '+(monthIndex+1)+' tidak ada pada bulan kalender tersebut.');
    return date.getTime();
  }
  const dateLabel=stamp=>new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(stamp));
  function balancePath(quantity,price,opening,costs,plan,data,kind){
    if(plan.error)return null;
    let balance=opening-plan.initialFee,lowest=balance,lowestWhen='sebelum bulan 1',firstNegative=balance<0?'sebelum bulan 1':null;
    const values=[];
    if(data.calendarMode==='bertanggal'&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(data.startMonth))throw Error('Pilih bulan pertama jadwal untuk menghitung tanggal transaksi.');
    for(let index=0;index<quantity.length;index++){
      const sale=Math.round(quantity[index]*price),expense=costs[index],repayment=plan.principal[index],fee=plan.fee[index];
      if(data.calendarMode==='bulanan'){
        balance+=sale-expense-repayment-fee;
        if(balance<lowest){lowest=balance;lowestWhen='bulan '+(index+1)}
        if(balance<0&&firstNegative===null)firstNegative='pada akhir bulan '+(index+1);
      }else{
        const events=new Map();
        const add=(value,day,label)=>{if(value===0)return;const stamp=readDay(day,index,data.startMonth,label);events.set(stamp,(events.get(stamp)||0)+value)};
        add(sale,scheduleState.incomeDay[index],'hasil masuk');
        add(-expense,scheduleState.expenseDay[index],'biaya keluar');
        add(-repayment,scheduleState[kind+'Day'][index],'pembayaran '+kind.toUpperCase());
        add(-fee,data[kind+'FeeDay'],'biaya terpisah '+kind.toUpperCase());
        for(const [stamp,change] of [...events.entries()].sort((a,b)=>a[0]-b[0])){
          balance+=change;if(balance<lowest){lowest=balance;lowestWhen=dateLabel(stamp)}
          if(balance<0&&firstNegative===null)firstNegative='pada '+dateLabel(stamp);
        }
      }
      values.push(balance);
    }
    return {values,lowest,lowestWhen,firstNegative};
  }
  function readMonthlyCosts(data,period,production,household){
    if(data.costMode==='rata'){
      const spread=total=>{const each=Math.floor(total/period),values=Array(period).fill(each);values[period-1]=total-each*(period-1);return values};
      const business=spread(production),home=spread(household);
      return business.map((value,index)=>value+home[index]);
    }
    const parts=[];
    for(const kind of ['production','household']){
      const amounts=[];
      for(let index=0;index<period;index++){
        const raw=scheduleState[kind][index];
        if(raw===undefined||raw.trim()==='')throw Error('Isi '+(kind==='production'?'biaya usaha':'kebutuhan rumah tangga')+' bulan '+(index+1)+'; gunakan 0 bila tidak ada.');
        const amount=parseAmount(raw);
        if(!Number.isFinite(amount)||amount<0)throw Error('Biaya bulan '+(index+1)+' harus angka rupiah nol atau lebih.');
        amounts.push(amount);
      }
      const target=kind==='production'?production:household;
      if(Math.abs(amounts.reduce((sum,value)=>sum+value,0)-target)>1)throw Error('Jumlah '+(kind==='production'?'biaya usaha':'kebutuhan rumah tangga')+' bulanan harus sama dengan total '+rupiah(target)+' pada langkah 03.');
      parts.push(amounts);
    }
    return parts[0].map((value,index)=>value+parts[1][index]);
  }
  function renderSchedule(data,price,lowPrice,offers,harvest,period,production,household){
    buildScheduleEditor(period,offers,data,production,household);
    if(harvest===null){scheduleMessage('Isi perkiraan hasil pada langkah 03 untuk membuat jadwal.');return}
    if(period>12){scheduleMessage('Jadwal rinci hanya tersedia sampai 12 bulan. Perbandingan biaya dasar tetap tersedia.');return}
    if(offers.some(offer=>offer.months>period)){scheduleMessage('Periode perhitungan harus mencakup seluruh lama pinjaman tawaran agar pembayaran setelah periode tidak terlewat.');return}
    const opening=parseAmount(data.openingCash);
    if(!Number.isFinite(opening)||opening<0){markInvalid('openingCash');scheduleMessage('Uang tersedia di awal harus berupa angka rupiah nol atau lebih.');return}
    const quantity=[];
    for(let index=0;index<period;index++){
      const raw=scheduleState.income[index];
      if(raw===undefined||raw.trim()===''){scheduleMessage('Isi hasil bulan '+(index+1)+'; gunakan 0 bila tidak ada penjualan.');return}
      const amount=parseAmount(raw,data.profile!=='nelayan');
      if(!Number.isFinite(amount)||amount<0||(data.profile==='nelayan'&&!Number.isInteger(amount))){scheduleMessage('Hasil bulan '+(index+1)+' harus angka '+(data.profile==='nelayan'?'perjalanan utuh':'nol atau lebih')+'.');return}
      quantity.push(amount);
    }
    const sum=quantity.reduce((total,amount)=>total+amount,0);
    if(Math.abs(sum-harvest)>0.001){scheduleMessage('Jumlah hasil bulanan '+actualQuantity(sum)+' belum sama dengan perkiraan hasil '+actualQuantity(harvest)+' pada langkah 03.');return}
    let costs;
    try{costs=readMonthlyCosts(data,period,production,household)}catch(error){scheduleMessage(error.message);return}
    const plans=offers.map((offer,index)=>paymentPlan(offer,index?'b':'a',period));
    const results=plans.map((plan,index)=>{
      if(plan.error)return {error:plan.error};
      try{return {base:balancePath(quantity,price,opening,costs,plan,data,index?'b':'a'),low:lowPrice===null?null:balancePath(quantity,lowPrice,opening,costs,plan,data,index?'b':'a')}}catch(error){return {error:error.message}}
    });
    const notices=results.map(item=>item.error?'<p class="schedule-message">'+escapeHtml(item.error)+'</p>':'').join('');
    if(!results.some(item=>item.base)){$('scheduleResults').innerHTML=notices;$('simpleCalendar').innerHTML='<h3>Kalender bayar sederhana</h3><p>Lengkapi jadwal tertulis dan perkiraan hasil untuk melihat kalender.</p>';$('sheetContent').innerHTML+=row('Jadwal kas','Belum dapat dihitung: '+results.map(item=>escapeHtml(item.error)).join(' '));return}
    const summary=results.map((item,index)=>{
      if(!item.base)return '';
      const first=item.base.firstNegative?'negatif pertama '+item.base.firstNegative:'tidak negatif dalam periode ini';
      return '<div class="schedule-summary"><strong>Tawaran '+(index?'B':'A')+'</strong><span>Saldo terendah '+rupiah(item.base.lowest)+' ('+escapeHtml(item.base.lowestWhen)+'); '+first+'.'+(item.low?' Pada nilai jual turun: saldo terendah '+rupiah(item.low.lowest)+'.':'')+'</span></div>';
    }).join('');
    const tableRows=quantity.map((amount,index)=>'<tr><th scope="row">'+(index+1)+'</th><td>'+actualQuantity(amount)+'</td><td>'+rupiah(Math.round(amount*price))+'</td><td>'+rupiah(costs[index])+'</td>'+results.map((item,offerIndex)=>'<td>'+(item.base?rupiah(plans[offerIndex].values[index]):'—')+'</td>').join('')+results.map(item=>'<td class="'+(item.base?.values[index]<0?'negative':'')+'">'+(item.base?rupiah(item.base.values[index]):'—')+'</td>').join('')+'</tr>').join('');
    const resultHeaders=['Bulan','Hasil','Penjualan','Biaya + kebutuhan',...offers.map((_,index)=>'Bayar '+(index?'B':'A')),...offers.map((_,index)=>'Saldo akhir '+(index?'B':'A'))];
    $('scheduleResults').innerHTML=notices+'<div class="schedule-summary-grid">'+summary+'</div><div class="schedule-table-wrap"><table class="schedule-table results-table"><thead><tr>'+resultHeaders.map(label=>'<th>'+label+'</th>').join('')+'</tr></thead><tbody>'+tableRows+'</tbody></table></div><p class="schedule-hint">Saldo terendah mencakup biaya awal bila diisi. Dalam mode bertanggal, saldo terendah bisa terjadi sebelum akhir bulan.</p>';
    const cards=quantity.map((amount,index)=>{
      const offersHtml=results.map((item,offerIndex)=>'<div class="calendar-offer"><strong>Tawaran '+(offerIndex?'B':'A')+'</strong><span>Bayar '+(item.base?rupiah(plans[offerIndex].values[index]):'belum lengkap')+'</span><span class="'+(item.base?.values[index]<0?'negative':'')+'">Sisa akhir bulan '+(item.base?rupiah(item.base.values[index]):'belum dihitung')+'</span></div>').join('');
      return '<article class="calendar-month"><h4>Bulan '+(index+1)+'</h4><p>Hasil masuk '+actualQuantity(amount)+' ('+rupiah(Math.round(amount*price))+')</p><p>Biaya usaha dan rumah tangga '+rupiah(costs[index])+'</p>'+offersHtml+'</article>';
    }).join('');
    $('simpleCalendar').innerHTML='<h3>Kalender bayar sederhana</h3><p>Perkiraan dari angka yang Anda masukkan. Saldo negatif berarti waktu dan jumlah pembayaran perlu diperiksa.</p><div class="calendar-grid">'+cards+'</div>'+(data.calendarMode==='bertanggal'?'<p class="schedule-hint">Saldo bisa turun di tengah bulan meskipun sisa akhir bulan positif. Lihat saldo terendah pada hasil rinci.</p>':'');
    const print=results.map((item,index)=>item.base?'Tawaran '+(index?'B':'A')+': saldo terendah '+rupiah(item.base.lowest)+' ('+item.base.lowestWhen+')'+(item.base.firstNegative?', negatif pertama '+item.base.firstNegative:', tidak negatif dalam periode')+(item.low?'; pada nilai jual turun '+rupiah(item.low.lowest):'')+'.':'Tawaran '+(index?'B':'A')+': '+item.error+'.').join(' ');
    $('sheetContent').innerHTML+=row('Jadwal kas',print+' Biaya '+(data.costMode==='rata'?'dibagi rata':'diisi per bulan')+'; ketelitian '+(data.calendarMode==='bertanggal'?'akhir tiap tanggal transaksi':'akhir bulan')+'.');
  }
  function calculate(){
    const data=values(),errors=[];clearInvalid();
    updateOfferControls(data);
    updateNumberSource(data);
    const price=number(data,'price',profile().price,errors,{decimal:true});
    const lowPrice=data.lowPrice===''?null:number(data,'lowPrice',profile().low,errors,{decimal:true,zero:true});
    if(Number.isFinite(price)&&lowPrice!==null&&Number.isFinite(lowPrice)&&lowPrice>price){errors.push('Nilai uji turun tidak boleh lebih tinggi daripada nilai awal.');markInvalid('lowPrice')}
    const two=data.offerCount==='two';
    const a=readOffer(data,'a','A',errors),b=two?readOffer(data,'b','B',errors):null;
    let harvest=null,period=null,production=0,household=0;
    if(data.harvestKg!==''){
      harvest=number(data,'harvestKg',profile().quantity,errors,{decimal:data.profile!=='nelayan',integer:data.profile==='nelayan'});
      period=number(data,'harvestMonths','Periode perhitungan',errors,{integer:true});
      production=number(data,'productionCost',profile().cost,errors,{zero:true});
      household=number(data,'householdCost','Kebutuhan rumah tangga',errors,{zero:true});
      if(Number.isFinite(period)&&period>120){errors.push('Periode perhitungan harus paling banyak 120 bulan.');markInvalid('harvestMonths')}
    }
    if(errors.length){$('errors').hidden=false;$('errors').innerHTML='<b>Periksa isian:</b><ul>'+errors.map(error=>'<li>'+escapeHtml(error)+'</li>').join('')+'</ul><span>Format yang diterima: 3000000 atau 3.000.000; untuk angka desimal 3.428,13.</span>';$('plainSummary').innerHTML='';$('results').innerHTML='';$('calculationDetails').hidden=true;$('calculationExplanation').innerHTML='';$('comparison').innerHTML='';if($('questions'))$('questions').innerHTML='';$('cashflow').innerHTML='';$('scheduleResults').textContent='Perbaiki isian pada langkah sebelumnya sebelum membaca jadwal.';$('simpleCalendar').innerHTML='';$('sheetContent').innerHTML=row('Belum dapat dihitung','Perbaiki isian yang ditandai terlebih dahulu.');$('result-status').textContent='Hitungan ditahan karena ada isian yang belum valid.';$('mobileSummary').textContent='Periksa isian yang ditandai';return false}
    $('errors').hidden=true;$('errors').innerHTML='';
    const offers=b?[a,b]:[a],max=Math.max(...offers.map(offer=>offer.cost/price),1);
    $('results').innerHTML=offers.map((o,i)=>renderOffer(o,price,max,i)).join('');
    const sameSchedule=(a.pattern==='akhir'&&b?.pattern==='akhir')||(a.totalMethod==='cicilan'&&b?.totalMethod==='cicilan')||(a.totalMethod==='jadwal'&&b?.totalMethod==='jadwal'&&a.balloon===b.balloon&&a.monthly.length===b.monthly.length&&a.monthly.every((amount,index)=>amount===b.monthly[index]));
    const comparable=two&&a.received===b.received&&a.months===b.months&&sameSchedule;
    renderCalculation(offers,price,comparable);
    $('comparison').innerHTML=!two?'<div class="comparison"><strong>Satu tawaran diperiksa</strong><p>Tambahkan tawaran kedua bila ingin membandingkan biaya dengan syarat yang sepadan.</p></div>':comparable?'<div class="comparison"><strong>Selisih '+kg(Math.abs(a.cost-b.cost)/price)+'</strong><p>Setara '+rupiah(Math.abs(a.cost-b.cost))+' ketika uang diterima, lama pinjaman, dan cara membayar sama. Biaya lebih kecil belum tentu berarti tawaran tersebut tersedia atau sesuai kebutuhan Anda.</p></div>':'<div class="comparison warning"><strong>Belum bisa dibandingkan langsung</strong><p>Uang diterima, lama pinjaman, atau cara membayar berbeda. Baca hasil masing-masing tanpa mengurutkan mana yang lebih murah.</p></div>';
    const pending=[];
    for(const [prefix,label,offer] of offers.map((offer,index)=>[index?'b':'a',index?'B':'A',offer])){
      if(!data.checks[prefix+'NetConfirmed'])pending.push('Tawaran '+label+': berapa uang bersih yang benar-benar diterima setelah potongan awal?');
      if(!data.checks[prefix+'FeesConfirmed'])pending.push('Tawaran '+label+': biaya wajib dan potongan apa saja yang harus dibayar?');
      if(!data.checks[prefix+'ScheduleConfirmed'])pending.push('Tawaran '+label+': berapa jumlah dan kapan tanggal tiap pembayaran?');
      if(!data.checks[prefix+'TermsConfirmed'])pending.push('Tawaran '+label+': apa aturan denda, jaminan, dan pelunasan lebih awal? Jika tidak ada, minta tertulis.');
      if(offer.pattern==='lain')pending.push('Tawaran '+label+': bagaimana cara dan waktu membayar yang sebenarnya?');
      if(offer.totalMethod==='cicilan')pending.push('Tawaran '+label+': apakah semua cicilan sama besar tanpa pelunasan akhir tambahan?');
      if(offer.totalMethod==='jadwal'&&offer.balloon>0)pending.push('Tawaran '+label+': apakah pelunasan akhir '+rupiah(offer.balloon)+' benar-benar di luar cicilan bulan terakhir?');
    }
    const timing=offers.map((offer,index)=>'Tawaran '+(index?'B':'A')+': '+(offer.totalMethod==='jadwal'?'jumlah cicilan berubah selama '+offer.months+' bulan'+(offer.balloon>0?' dan ada pelunasan akhir tambahan '+rupiah(offer.balloon):''):offer.totalMethod==='cicilan'?rupiah(offer.installment)+' tiap bulan selama '+offer.months+' bulan':offer.pattern==='akhir'?'lunas pada bulan ke-'+offer.months:'periksa jadwal pembayaran tertulis')).join('; ');
    $('plainSummary').innerHTML='<h3>Arti hasil ini</h3><ol><li><strong>Biaya pinjaman:</strong> '+offers.map((offer,index)=>(index?'B':'A')+' '+kg(offer.cost/price)).join('; ')+' setara nilai jual kotor, bukan laba.</li><li><strong>Waktu membayar:</strong> '+escapeHtml(timing)+'.</li><li><strong>Sebelum memutuskan:</strong> '+(pending.length?'ada '+pending.length+' hal yang perlu dicocokkan dengan dokumen atau ditanyakan kepada penyedia.':'semua kotak telah Anda centang, tetapi aplikasi belum memeriksa dokumen dan kemampuan membayar.')+'</li></ol>';
    if($('questions'))$('questions').innerHTML=pending.length?'<div class="questions"><h3>Pertanyaan untuk penyedia</h3><ul>'+pending.map(item=>'<li>'+escapeHtml(item)+'</li>').join('')+'</ul><p>Bawa daftar ini saat meminta penjelasan tertulis. Centang di atas mencatat pemeriksaan Anda, bukan pemeriksaan aplikasi.</p></div>':'<div class="questions complete"><h3>Catatan dokumen</h3><p>Anda telah menandai informasi utama sebagai tertulis. Aplikasi belum membaca atau memeriksa dokumennya.</p></div>';
    renderCashflow(offers,price,lowPrice,data,harvest,period,production,household);
    $('result-status').textContent='Diperbarui saat angka berubah · '+(data.profile==='nelayan'?'nilai jual':'harga')+' '+harga(price)+'/'+profile().per;
    $('mobileSummary').textContent='A '+kg(a.cost/price)+(two?' · B '+kg(b.cost/price):'');
    let sheet=row('Jenis usaha',escapeHtml(profile().name));
    sheet+=row('Nilai jual per satuan',harga(price)+'/'+profile().per+(lowPrice===null?'':', uji turun '+harga(lowPrice)+'/'+profile().per));
    sheet+=row('Asal angka',escapeHtml(priceOrigin(data)));
    offers.forEach((o,i)=>{sheet+=row('Tawaran '+(i?'B':'A'),escapeHtml(o.name)+' — diterima '+rupiah(o.received)+'; seluruh pembayaran dan biaya lain '+rupiah(o.total+o.extra)+'; selisih biaya '+rupiah(o.cost)+' (setara '+kg(o.cost/price)+' dari nilai jual kotor). Seluruh pembayaran setara '+kg((o.total+o.extra)/price)+'. Lama '+o.months+' bulan, '+patternLabel(o.pattern)+(o.totalMethod==='cicilan'?'; total dari '+rupiah(o.installment)+' × '+o.months+' cicilan tetap':o.totalMethod==='jadwal'?'; total dari cicilan berubah '+rupiah(o.total-o.balloon)+' + pelunasan akhir '+rupiah(o.balloon):'')+'.')});
    sheet+=row('Rumus','Biaya = seluruh pembayaran + biaya lain − uang diterima. Setara hasil = biaya ÷ nilai jual per satuan.');
    if(two)sheet+=row('Perbandingan',comparable?'Selisih biaya '+rupiah(Math.abs(a.cost-b.cost))+' atau '+kg(Math.abs(a.cost-b.cost)/price)+'.':'Syarat kedua tawaran berbeda; jangan langsung membandingkan biayanya.');
    if(harvest!==null){const net=harvest*price-production-household,netLow=lowPrice===null?null:harvest*lowPrice-production-household;sheet+=row('Hasil simulasi',kg(harvest)+' selama '+period+' bulan; sesudah biaya dan kebutuhan '+rupiah(net)+(netLow===null?'':'; pada nilai jual turun '+rupiah(netLow))+'.')}
    if(pending.length){
      const brief=[];
      const active=two?['a','b']:['a'];
      const net=active.filter(key=>!data.checks[key+'NetConfirmed']).map(key=>key.toUpperCase());
      const fees=active.filter(key=>!data.checks[key+'FeesConfirmed']).map(key=>key.toUpperCase());
      const schedule=active.filter(key=>!data.checks[key+'ScheduleConfirmed']).map(key=>key.toUpperCase());
      const terms=active.filter(key=>!data.checks[key+'TermsConfirmed']).map(key=>key.toUpperCase());
      const patterns=active.filter(key=>data[key+'TotalMethod']==='total'&&data[key+'Pattern']==='lain').map(key=>key.toUpperCase());
      if(net.length)brief.push('Uang bersih diterima: '+net.join(', ')+'.');
      if(fees.length)brief.push('Biaya/potongan: '+fees.join(', ')+'.');
      if(schedule.length)brief.push('Jumlah dan tanggal bayar: '+schedule.join(', ')+'.');
      if(terms.length)brief.push('Denda, jaminan, dan pelunasan awal: '+terms.join(', ')+'.');
      if(patterns.length)brief.push('Cara membayar: '+patterns.join(', ')+'.');
      const equal=active.filter(key=>data[key+'TotalMethod']==='cicilan').map(key=>key.toUpperCase());
      if(equal.length)brief.push('Pastikan cicilan tetap tanpa pelunasan akhir tambahan: '+equal.join(', ')+'.');
      const balloon=active.filter(key=>data[key+'TotalMethod']==='jadwal'&&parseAmount(data[key+'Balloon'])>0).map(key=>key.toUpperCase());
      if(balloon.length)brief.push('Pastikan pelunasan akhir tidak dihitung dua kali: '+balloon.join(', ')+'.');
      sheet+=row('Belum dipastikan',escapeHtml(brief.join(' ')));
      sheet+=row('Pertanyaan tertulis',escapeHtml(pending.join(' ')));
    }
    sheet+=row('Sebelum memilih','Minta rincian biaya dan jadwal bayar tertulis; periksa status penyedia melalui kanal resmi.');
    $('sheetContent').innerHTML=sheet;
    if(mode==='lab')renderSchedule(data,price,lowPrice,offers,harvest,period,production,household);
    else{$('scheduleEditor').innerHTML='';$('scheduleResults').innerHTML='';$('simpleCalendar').innerHTML='';editorSignature=''}
    return true;
  }

  function setDraftStatus(text){$('draft-status').textContent=text}
  function saveDraft(){const valid=calculate();try{localStorage.setItem(KEY,JSON.stringify({version:1,data:values(),mode,entryMode,savedAt:new Date().toISOString()}));setDraftStatus(valid?'Isian tersimpan di browser perangkat ini.':'Isian sementara tersimpan. Lengkapi bagian yang ditandai sebelum memakai hasil.')}catch{setDraftStatus('Browser tidak mengizinkan penyimpanan. Salin angka penting sebelum menutup halaman.')}}
  function loadDraft(){try{const raw=localStorage.getItem(KEY);if(!raw){setDraftStatus('Belum ada isian tersimpan di browser ini.');return}const parsed=JSON.parse(raw);if(parsed.version!==1||!parsed.data||typeof parsed.data!=='object')throw Error('Simpanan tidak cocok');applyValues(parsed.data,['contoh','sendiri'].includes(parsed.entryMode)?parsed.entryMode:'lama');setMode(parsed.mode==='lab'?'lab':'cepat');const valid=calculate();setDraftStatus(valid?'Isian tersimpan telah dibuka. Periksa kembali sumber setiap angka.':'Isian sementara telah dibuka. Lengkapi bagian yang ditandai sebelum memakai hasil.')}catch{setDraftStatus('Simpanan tidak dapat dibaca. Hapus lalu simpan ulang bila perlu.')}}
  function deleteDraft(){try{localStorage.removeItem(KEY);setDraftStatus('Simpanan di browser ini telah dihapus.')}catch{setDraftStatus('Browser tidak dapat menghapus simpanan.')}}
  function exportPortable(){
    if(!calculate()){setDraftStatus('Perbaiki isian sebelum mengunduh berkas.');return}
    try{
      const payload={format:PORTABLE_FORMAT,version:1,appVersion:'2.7.0',savedAt:new Date().toISOString(),mode,entryMode,data:values()};
      const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),link=document.createElement('a');
      link.href=url;link.download='TIMBANG_DULU_Isian_'+new Date().toISOString().slice(0,10)+'.json';
      document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
      setDraftStatus('Permintaan unduh dikirim ke browser. Periksa folder Unduhan; berkas ini memuat angka tawaran Anda.');
    }catch{setDraftStatus('Berkas tidak dapat diunduh. Coba Simpan di browser atau Cetak / simpan PDF.')}
  }
  function validPortable(parsed){
    if(!parsed||parsed.format!==PORTABLE_FORMAT||parsed.version!==1||!['cepat','lab'].includes(parsed.mode))return false;
    const data=parsed.data;
    if(!data||typeof data!=='object'||Array.isArray(data)||!data.checks||typeof data.checks!=='object'||Array.isArray(data.checks)||!data.schedule||typeof data.schedule!=='object'||Array.isArray(data.schedule))return false;
    if(!ids.every(id=>newIds.includes(id)?(data[id]===undefined||typeof data[id]==='string'&&data[id].length<=160):(typeof data[id]==='string'&&data[id].length<=160)))return false;
    if(!checkIds.every(id=>newCheckIds.includes(id)?data.checks[id]===undefined||typeof data.checks[id]==='boolean':typeof data.checks[id]==='boolean'))return false;
    if(!scheduleKeys.every(kind=>Array.isArray(data.schedule[kind])&&data.schedule[kind].length<=12&&data.schedule[kind].every(value=>typeof value==='string'&&value.length<=80)))return false;
    if(data.paymentSchedules!==undefined&&(!data.paymentSchedules||typeof data.paymentSchedules!=='object'||Array.isArray(data.paymentSchedules)||!['a','b'].every(kind=>Array.isArray(data.paymentSchedules[kind])&&data.paymentSchedules[kind].length<=120&&data.paymentSchedules[kind].every(value=>typeof value==='string'&&value.length<=80))))return false;
    return ['sawit','padi','karet','nelayan'].includes(data.profile)&&['akhir','bulanan','lain'].includes(data.aPattern)&&['akhir','bulanan','lain'].includes(data.bPattern)&&['rata','rinci'].includes(data.costMode)&&['bulanan','bertanggal'].includes(data.calendarMode)&&(data.offerCount===undefined||['one','two'].includes(data.offerCount))&&(data.aTotalMethod===undefined||['total','cicilan','jadwal'].includes(data.aTotalMethod))&&(data.bTotalMethod===undefined||['total','cicilan','jadwal'].includes(data.bTotalMethod));
  }
  async function importPortable(event){
    const input=event.target,file=input.files?.[0];
    if(!file)return;
    try{
      if(file.size>100000)throw Error('Berkas terlalu besar (batas 100 KB).');
      const parsed=JSON.parse(await file.text());
      if(!validPortable(parsed))throw Error('Berkas ini bukan simpanan TIMBANG DULU yang dapat dibuka.');
      if(!window.confirm('Buka berkas ini dan ganti isian yang sedang terlihat? Simpanan di browser tidak berubah.')){setDraftStatus('Pembukaan dibatalkan. Isian Anda tidak berubah.');return}
      const before=values(),beforeMode=mode,beforeEntryMode=entryMode;
      applyValues(parsed.data,['contoh','sendiri'].includes(parsed.entryMode)?parsed.entryMode:'lama');setMode(parsed.mode);
      if(!calculate()){
        applyValues(before,beforeEntryMode);setMode(beforeMode);calculate();
        throw Error('Angka pada berkas tidak valid. Isian sebelumnya dipertahankan.');
      }
      setDraftStatus('Berkas isian telah dibuka. Periksa angkanya, lalu pilih Simpan di browser jika ingin menyimpannya di perangkat ini.');
    }catch(error){setDraftStatus(error instanceof SyntaxError?'Isi berkas tidak dapat dibaca.':error.message||'Berkas isian tidak dapat dibuka.')}
    finally{input.value=''}
  }
  function legacyDraft(kind){
    try{
      const parsed=JSON.parse(localStorage.getItem(LEGACY[kind])||'null');
      if(!parsed||!parsed.data||typeof parsed.data!=='object')return null;
      if(kind==='utama'&&parsed.version!==1)return null;
      if(kind==='lab'&&![1,2].includes(parsed.version))return null;
      return parsed;
    }catch{return null}
  }
  function refreshLegacyImport(){
    const select=$('legacySource'),previous=select.value;
    select.replaceChildren();
    for(const kind of ['utama','lab']){
      const draft=legacyDraft(kind);
      if(!draft)continue;
      const label=kind==='utama'?'TIMBANG DULU utama 1.2':'TIMBANG DULU LAB 0.3';
      select.add(new Option(label,kind));
    }
    $('legacyImport').hidden=!select.options.length;
    if([...select.options].some(option=>option.value===previous))select.value=previous;
  }
  function importLegacy(){
    const kind=$('legacySource').value,parsed=legacyDraft(kind);
    if(!parsed){$('legacyStatus').textContent='Simpanan lama tidak ditemukan atau tidak dapat dibaca.';refreshLegacyImport();return}
    const data=JSON.parse(JSON.stringify(parsed.data));
    if(kind==='utama')data.profile='sawit';
    let needsScheduleReview=false;
    if(kind==='lab'&&parsed.version===1&&data.schedule){
      for(const offer of ['a','b'])if(parseAmount(data[offer+'Extra'])>0){data.schedule[offer]=[];needsScheduleReview=true}
    }
    applyValues(data,'lama');
    setMode(kind==='lab'?'lab':'cepat');
    calculate();
    $('legacyStatus').textContent=needsScheduleReview?'Isian dari LAB lama telah dibuka. Isi ulang jadwal pembayaran dan waktu biaya lain agar tidak dihitung dua kali. Simpanan lama tetap ada.':'Isian lama telah dibuka. Periksa angkanya, lalu pilih Simpan di browser jika ingin menyimpan di aplikasi ini. Simpanan lama tetap ada.';
  }
  function updateConnection(){const online=navigator.onLine;$('connection-status').textContent=online?'Siap digunakan':'Koneksi terputus · hitungan tetap berjalan'}
  function init(){
    for(const kind of ['a','b'])for(let month=1;month<=12;month++)$(kind+'FeeMonth').add(new Option('Bulan '+month,String(month)));
    if(new URLSearchParams(location.search).get('embed')==='1')document.body.classList.add('embedded');
    try{if(localStorage.getItem(TEXT_SIZE_KEY)==='besar'){document.body.classList.add('large-text');$('textSizeToggle').setAttribute('aria-pressed','true');$('textSizeToggle').textContent='Ukuran teks biasa'}}catch{}
    $('textSizeToggle').addEventListener('click',()=>{const large=document.body.classList.toggle('large-text');$('textSizeToggle').setAttribute('aria-pressed',String(large));$('textSizeToggle').textContent=large?'Ukuran teks biasa':'Perbesar teks';try{localStorage.setItem(TEXT_SIZE_KEY,large?'besar':'biasa')}catch{}});
    $('startGuide').addEventListener('click',()=>{guideReturnMode=mode;setMode('cepat');guideActive=true;guideStep=1;renderGuide();window.scrollTo({top:0,behavior:'instant'})});
    $('guideBack').addEventListener('click',()=>{if(guideStep>1){guideStep--;renderGuide();window.scrollTo({top:0,behavior:'instant'})}});
    $('guideNext').addEventListener('click',advanceGuide);
    $('guideExit').addEventListener('click',exitGuide);
    for(const [id,topic] of [['helpOne','one'],['helpVariable','variable'],['helpPrint','print']])$(id).addEventListener('click',()=>helpTopic(topic,true));
    $('quickMode').addEventListener('click',()=>{setMode('cepat');calculate()});
    $('labMode').addEventListener('click',()=>{setMode('lab');calculate()});
    $('sampleNumbers').addEventListener('click',useSampleNumbers);
    $('ownNumbers').addEventListener('click',()=>useOwnNumbers());
    $('exampleMitra').addEventListener('click',()=>usePriceExample('mitra'));
    $('examplePetani').addEventListener('click',()=>usePriceExample('apkasindo'));
    $('importLegacy').addEventListener('click',importLegacy);
    $('profile').addEventListener('change',()=>{
      const selected=$('profile').value;
      applyValues(ownBlank(selected),'sendiri');
      setDraftStatus('Profil berubah. Angka contoh dan tawaran sebelumnya dikosongkan agar tidak tercampur dengan usaha lain.');
    });
    document.querySelectorAll('[data-field]:not(#profile)').forEach(input=>{input.addEventListener('input',()=>{if(input.id==='price')priceBasis='manual';if(guideActive)$('guideMessage').textContent='';calculate()});input.addEventListener('change',calculate)});
    document.querySelectorAll('[data-check]').forEach(input=>input.addEventListener('change',calculate));
    document.querySelectorAll('.payment-editor').forEach(editor=>editor.addEventListener('input',event=>{
      const input=event.target.closest('input[data-payment]');if(!input)return;
      paymentSchedules[input.dataset.payment][Number(input.dataset.month)-1]=input.value.trim();calculate();
    }));
    $('scheduleEditor').addEventListener('input',event=>{
      const input=event.target.closest('input[data-schedule]');if(!input)return;
      scheduleState[input.dataset.schedule][Number(input.dataset.month)-1]=input.value.trim();calculate();
    });
    function fillIncome(atEnd){
      const harvest=parseAmount($('harvestKg').value,profile().per!=='perjalanan');
      const period=parseAmount($('harvestMonths').value);
      if(!Number.isFinite(harvest)||harvest<=0||!Number.isInteger(period)||period<1||period>12){scheduleMessage('Isi hasil dan periode 1–12 bulan pada langkah 03 lebih dulu.');return}
      if(profile().per==='perjalanan'&&!Number.isInteger(harvest)){scheduleMessage('Jumlah perjalanan harus bilangan bulat.');return}
      const values=Array(period).fill(0);
      if(atEnd)values[period-1]=harvest;
      else if(profile().per==='perjalanan'){const each=Math.floor(harvest/period);values.fill(each);for(let i=0;i<harvest%period;i++)values[i]++}
      else{const each=Math.floor(harvest/period*100)/100;values.fill(each);values[period-1]=Number((harvest-each*(period-1)).toFixed(2))}
      scheduleState.income=values.map(String);editorSignature='';calculate();
    }
    $('spreadEvenly').addEventListener('click',()=>fillIncome(false));
    $('allAtEnd').addEventListener('click',()=>fillIncome(true));
    $('fillCostEvenly').addEventListener('click',()=>{
      const period=parseAmount($('harvestMonths').value),production=parseAmount($('productionCost').value),household=parseAmount($('householdCost').value);
      if(!Number.isInteger(period)||period<1||period>12||!Number.isFinite(production)||production<0||!Number.isFinite(household)||household<0){scheduleMessage('Isi periode 1–12 bulan dan total biaya yang valid pada langkah 03 lebih dulu.');return}
      const fill=total=>{const each=Math.floor(total/period),values=Array(period).fill(each);values[period-1]=total-each*(period-1);return values.map(String)};
      scheduleState.production=fill(production);scheduleState.household=fill(household);$('costMode').value='rinci';editorSignature='';calculate();
    });
    $('recalculate').addEventListener('click',calculate);
    $('jumpResults').addEventListener('click',()=>$('result-heading').scrollIntoView({behavior:'smooth',block:'start'}));
    $('print').addEventListener('click',()=>{if(calculate())window.print();else document.querySelector('.invalid')?.focus()});
    $('saveDraft').addEventListener('click',saveDraft);$('loadDraft').addEventListener('click',loadDraft);$('deleteDraft').addEventListener('click',deleteDraft);
    $('exportDraft')?.addEventListener('click',exportPortable);
    $('chooseImport')?.addEventListener('click',()=>$('importFile')?.click());
    $('importFile')?.addEventListener('change',importPortable);
    $('reset').addEventListener('click',useSampleNumbers);
    window.addEventListener('online',updateConnection);window.addEventListener('offline',updateConnection);updateConnection();updateProfile();setMode(new URLSearchParams(location.search).get('mode'));calculate();refreshLegacyImport();document.body.dataset.appReady='true';
    const requestedHelp=new URLSearchParams(location.search).get('help');
    if(requestedHelp&&new URLSearchParams(location.search).get('embed')!=='1')setTimeout(()=>helpTopic(requestedHelp,false),100);
    if(window.parent!==window&&'ResizeObserver'in window){const send=()=>window.parent.postMessage({type:'timbang-dulu:height',height:Math.ceil(document.documentElement.scrollHeight)},'*');new ResizeObserver(send).observe(document.body);window.addEventListener('load',send);send()}
  }
  if(parseAmount('3.000.000')!==3000000||parseAmount('3.428,13',true)!==3428.13||Math.round(1200000/3428)!==350){document.body.innerHTML='<p>Kesalahan pemeriksaan hitungan. Jangan gunakan aplikasi ini.</p>';return}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  window.TimbangDuluQA={parseAmount,calculate,values,mode:()=>mode,entryMode:()=>entryMode,guide:()=>({active:guideActive,step:guideStep})};
})();
