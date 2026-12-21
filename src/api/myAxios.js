import axios from "axios";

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

// TODO : 인터셉터 처리 22일 진행 예정

export default myAxios;
