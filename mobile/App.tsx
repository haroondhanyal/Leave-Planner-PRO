import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, Alert, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { CalendarDays, FileClock, Home, Plus, UserRound } from 'lucide-react-native';
import { BrandLogo } from './src/components/Brand';
import ApplyScreen, { type Draft } from './src/screens/ApplyScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import RequestsScreen from './src/screens/RequestsScreen';
import { api, jsonPost } from './src/api';
import { colors } from './src/theme';
import { demoEmployee, demoLeaves, type Employee, type Leave, type Tab } from './src/types';

const CACHE_KEY='leave-planner-mobile-cache-v1';
const tabs:{name:Tab;icon:typeof Home}[]=[{name:'Home',icon:Home},{name:'Calendar',icon:CalendarDays},{name:'Apply',icon:Plus},{name:'Requests',icon:FileClock},{name:'Profile',icon:UserRound}];
function localWorkingDays(start:string,end:string,halfDay:boolean){if(!start||!end||end<start)return 0;let total=0;for(let date=new Date(`${start}T12:00:00`),last=new Date(`${end}T12:00:00`);date<=last;date.setDate(date.getDate()+1)){if(date.getDay()!==0&&date.getDay()!==6)total++}return halfDay&&total===1?0.5:total}

export default function App(){
 const [tab,setTab]=useState<Tab>('Home');
 const [employee,setEmployee]=useState<Employee>(demoEmployee);
 const [employees,setEmployees]=useState<Employee[]>([demoEmployee]);
 const [leaves,setLeaves]=useState<Leave[]>(demoLeaves);
 const [connected,setConnected]=useState(false);
 const [booting,setBooting]=useState(true);
 const [submitting,setSubmitting]=useState(false);
 useEffect(()=>{let mounted=true;const boot=async()=>{
  try{const cached=await AsyncStorage.getItem(CACHE_KEY);if(cached&&mounted){const snapshot=JSON.parse(cached) as {employee?:Employee;employees?:Employee[];leaves?:Leave[]};if(snapshot.employee)setEmployee(snapshot.employee);if(snapshot.employees?.length)setEmployees(snapshot.employees);if(snapshot.leaves)setLeaves(snapshot.leaves)}}catch{}
  try{
   const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),3500);try{await api('/api/health',{signal:controller.signal})}finally{clearTimeout(timeout)}
   let people=await api<Employee[]>('/api/employees');
   if(!people.length){await api('/api/employees',jsonPost(demoEmployee));people=await api<Employee[]>('/api/employees')}
   let requests=await api<Leave[]>('/api/leave-requests');
   if(!requests.length){for(const request of demoLeaves)await api('/api/leave-requests',jsonPost(request));requests=await api<Leave[]>('/api/leave-requests')}
   const current=people.find(person=>person.id==='EMP-001')||people[0]||demoEmployee;
   if(mounted){setEmployees(people);setEmployee(current);setLeaves(requests);setConnected(true);await AsyncStorage.setItem(CACHE_KEY,JSON.stringify({employee:current,employees:people,leaves:requests}))}
  }catch{if(mounted)setConnected(false)}finally{if(mounted)setBooting(false)}
 };void boot();return()=>{mounted=false}},[]);
 useEffect(()=>{if(!booting)void AsyncStorage.setItem(CACHE_KEY,JSON.stringify({employee,employees,leaves})).catch(()=>{})},[booting,employee,employees,leaves]);
 const submit=async(draft:Draft)=>{setSubmitting(true);try{let item:Leave;if(connected){item=await api<Leave>('/api/leave-requests/submit',jsonPost(draft))}else{const overlap=leaves.some(leave=>leave.employeeId===draft.employeeId&&leave.status!=='Rejected'&&draft.start<=leave.end&&draft.end>=leave.start);if(overlap)throw new Error('You already have a request on some of these dates.');item={...draft,id:`MOB-${Date.now()}`,days:localWorkingDays(draft.start,draft.end,draft.halfDay),status:'Pending',submitted:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'})}}setLeaves(current=>[item,...current]);setTab('Requests');Alert.alert('Request sent','Your leave request has been submitted for review.')}catch(error){Alert.alert('Could not submit',error instanceof Error?error.message:'Please try again.')}finally{setSubmitting(false)}};
 const screen=tab==='Home'?<HomeScreen employee={employee} leaves={leaves.filter(item=>item.employeeId===employee.id)} connected={connected} onNavigate={setTab}/>:tab==='Calendar'?<CalendarScreen leaves={leaves}/>:tab==='Apply'?<ApplyScreen employee={employee} submitting={submitting} onSubmit={submit}/>:tab==='Requests'?<RequestsScreen leaves={leaves.filter(item=>item.employeeId===employee.id)}/>:<ProfileScreen employee={employee} leaves={leaves.filter(item=>item.employeeId===employee.id)} connected={connected} onHelp={()=>Alert.alert('Leave Planner Pro','For help, contact your HR administrator.')}/>;
 return <SafeAreaView style={s.safe}><StatusBar style="dark"/><View style={s.header}><BrandLogo/><TouchableOpacity onPress={()=>setTab('Profile')} style={s.headerAvatar}><Text style={s.headerInitials}>{employee.avatar}</Text></TouchableOpacity></View><View style={s.content}>{screen}</View><View style={s.nav}>{tabs.map(({name,icon:Icon})=><TouchableOpacity key={name} onPress={()=>setTab(name)} style={[s.navItem,tab===name&&s.navItemActive]}><Icon size={18} color={tab===name?colors.purple:'#a1a3b2'}/><Text style={[s.navText,tab===name&&s.navTextActive]}>{name}</Text></TouchableOpacity>)}</View>{booting&&<View style={s.splash}><View style={s.splashGlow}/><BrandLogo large/><View style={s.loader}><ActivityIndicator color={colors.purple}/><Text style={s.loadingText}>Preparing your leave workspace</Text></View><View style={s.splashFoot}><Text style={s.splashFootText}>LEAVE PLANNER PRO</Text></View></View>}</SafeAreaView>
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:colors.canvas},header:{height:62,backgroundColor:'#fff',paddingHorizontal:17,flexDirection:'row',alignItems:'center',justifyContent:'space-between',borderBottomWidth:1,borderBottomColor:colors.line},headerAvatar:{width:32,height:32,borderRadius:16,backgroundColor:'#e9e7fb',alignItems:'center',justifyContent:'center'},headerInitials:{fontSize:8,fontWeight:'800',color:colors.purple},content:{flex:1},nav:{height:61,backgroundColor:'#fff',borderTopWidth:1,borderTopColor:colors.line,flexDirection:'row',alignItems:'center',justifyContent:'space-around',paddingBottom:2},navItem:{minWidth:52,alignItems:'center',justifyContent:'center',gap:3,height:45,borderRadius:9},navItemActive:{backgroundColor:'#f1effb',paddingHorizontal:9},navText:{fontSize:8,color:'#999bad',fontWeight:'600'},navTextActive:{color:colors.purple,fontWeight:'800'},splash:{position:'absolute',left:0,right:0,top:0,bottom:0,zIndex:10,backgroundColor:'#f8f8fc',alignItems:'center',justifyContent:'center'},splashGlow:{position:'absolute',width:260,height:140,borderRadius:120,backgroundColor:'#e9e7fc',opacity:.8},loader:{alignItems:'center',gap:10,marginTop:28},loadingText:{fontSize:9,color:'#8b8da1'},splashFoot:{position:'absolute',bottom:31},splashFootText:{fontSize:8,letterSpacing:2,color:'#a0a1b1',fontWeight:'700'}});
