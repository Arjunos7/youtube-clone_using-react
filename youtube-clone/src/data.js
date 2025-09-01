export const API_KEY='AIzaSyAEV1Y14FZZUSmhNkZbx8Rzly8cavrS7hg'

export const value_converter=(value)=>{
    if(value>=1000000){
        return Math.floor(value/1000000)+"M";
    }
    else if(value>=1000){
        return Math.floor(value/1000)+"K";
    }
    else{
        return value;
    }
}