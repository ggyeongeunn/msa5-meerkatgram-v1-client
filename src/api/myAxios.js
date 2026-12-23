import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const myAxios = axios.create({
  // Axios 호출 시, url 가장 앞에 내가 설정한 값을 접두사로 붙임
  baseURL: import.meta.env.VITE_API_SERVER_URL,
  
  headers: {
    'Content-Type': 'application/json',
  },
  // headers안의 Authorization 설정 관련 -> 민감한 정보들을 백과 프론트 사이에 전달여부를 정하는 속성
  // 크로스 도메인(서로 다른 도메인)에 요청을 보낼 때,
  // credential 정보를 담아서 보낼지 여부를 설정
  //    credential 정보 : Cookies, Header Authorization 항목 등
  withCredentials: true,
});

// Request Intercepter
myAxios.interceptors.request.use((config) => {
  const authStore = useAuthStore();

  // TODO : 액세스 토큰이 만료될 시, API 서버로의 요청이 모두 401 에러 발생
  //    - 새로고침으로 해결은 되나, 유저의 편의성을 위해서 추후 처리 필요

  // 액세스 토큰이 있으면 Header의 Authorization에 Bearer 토큰을 세팅
  if(authStore.accessToken) {
    config.headers.Authorization = `Bearer ${authStore.accessToken}`
  }

  return config;
});

export default myAxios;
