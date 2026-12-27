export type Employee = { id:string; name:string; role:string; department:string; avatar:string; email:string; manager:string; phone?:string };
export type Leave = { id:string; employeeId:string; type:string; start:string; end:string; days:number; status:'Pending'|'Approved'|'Rejected'|'Changes requested'; reason:string; submitted:string; halfDay?:boolean; half?:'First half'|'Second half'; emergency?:boolean; contact?:string };
export type Tab = 'Home'|'Calendar'|'Apply'|'Requests'|'Profile';
export const demoEmployee:Employee={id:'EMP-001',name:'Sofia Chen',role:'Product Designer',department:'Design',avatar:'SC',email:'sofia@northstar.example',manager:'Maya Chen'};
export const demoLeaves:Leave[]=[
 {id:'LP-1048',employeeId:'EMP-001',type:'Annual leave',start:'2027-01-12',end:'2027-01-16',days:5,status:'Approved',reason:'Family trip',submitted:'Dec 12'},
 {id:'LP-1047',employeeId:'EMP-001',type:'Sick leave',start:'2026-12-18',end:'2026-12-18',days:1,status:'Approved',reason:'Medical appointment',submitted:'Dec 17'},
 {id:'LP-1046',employeeId:'EMP-001',type:'Annual leave',start:'2027-02-20',end:'2027-02-21',days:2,status:'Pending',reason:'Travel',submitted:'Dec 23'}
];
