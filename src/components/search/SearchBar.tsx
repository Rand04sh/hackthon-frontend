import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
export default function SearchBar(){const navigate=useNavigate();const [area,setArea]=useState('كل المناطق'),[kind,setKind]=useState('كل العقارات'),[purpose,setPurpose]=useState('إيجار أو بيع');return <form className="search-panel" onSubmit={e=>{e.preventDefault();const q=new URLSearchParams({area,kind,purpose});navigate(`/search?${q.toString()}`);}}>
  <label className="search-field"><span>المنطقة</span><select value={area} onChange={e=>setArea(e.target.value)}><option>كل المناطق</option><option>الزقزقانية</option><option>الدعتور</option></select><ChevronDown size={16}/></label>
  <label className="search-field"><span>نوع العقار</span><select value={kind} onChange={e=>setKind(e.target.value)}><option>كل العقارات</option><option>شقة</option><option>بيت عربي</option><option>مكتب</option><option>أرض</option></select><ChevronDown size={16}/></label>
  <label className="search-field"><span>الغرض</span><select value={purpose} onChange={e=>setPurpose(e.target.value)}><option>إيجار أو بيع</option><option>إيجار</option><option>بيع</option></select><ChevronDown size={16}/></label>
  <button className="search-submit" type="submit"><Search size={18}/><span>دوّر</span></button>
</form>}
