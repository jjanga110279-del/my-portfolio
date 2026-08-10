import React, { useRef } from "react";
import "./index.css";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

import { avatar, projectA, projectB, projectC, projectD, life1, life2, life3, life4, life5, life6, life7, life8, card, card1, card2, card3, card4, card5, card6, card7, card8, card9, specLinen, prodLinen, specCheck, prodCheck, specMesh, prodMesh, specBlouse, prodBlouse, specCorduroy, prodCorduroy, specPadding, prodPadding, specBrunoTop, specBrunoSk, prodBrunoSet, specBootcut, prodBootcut, specLeather, prodLeather, specPrintTee, prodPrintTee, specFlowerTee, prodFlowerTee, specTweed, prodTweed, specStitchOps, prodStitchOps, specBaggy, prodBaggy, specTurtle, prodTurtle, specRibPolo, prodRibPolo, specEmbroideryShirt, prodEmbroideryShirt, specCelebJk, prodCelebJk, specCrinkleBlouse, prodCrinkleBlouse, specDoubleCoat, prodDoubleCoat, specNavyJk, specNavyPt, prodNavyJk, prodNavyPt, specStripeHand, specStripeVector, prodStripe, specChiffonHand, specChiffonVector, prodChiffon, specLeblancHand, specLeblancVector, prodLeblanc, specBustierHand, specBustierVector, prodBustier, specCardiganHand, specCardiganVector, prodCardigan, specFloralHoodyHand, specFloralShortsHand, specFloralSetupVector, prodFloralSetup, specBackbuttonJk, prodBackbuttonJk, specLineOps, prodLineOps, specCollarPadding, prodCollarPadding, specMemoryHoody, prodMemoryHoody, specCheckPadding, prodCheckPadding } from "./assets/images";

const workLogItems = [
  // =============== S/S =======================
  {
    id: "01-JENNY-BUSTIER",
    season: "S/S",
    code: "#01-JENNY FLORAL BUSTIER",
    handDrawing: true,
    handSpecImage: specBustierHand,
    vectorImage: specBustierVector,
    prodImage: prodBustier,
    itemTitle: "S/S 제니 뷔스티에 탑 (제니 뷔스티에)",
    details: [
      "과거 손도식화(왼쪽)의 간단한 스케치를 깔끔한 일러스트 도식화(가운데)로 깔끔하게 복원/재구축",
      "앞판 딥 V넥 크로스 오버 랩 스타일 및 가슴 컵 언더라인 주름(셔링) 장식 봉제 설계",
      "뒷허리단 고무줄 밴드(30mm밴드 단면 10\" 커팅)를 내장해 편안한 핏의 셔링 실루엣 완성"
    ],
    analysis: "과거 실무 핵심 부자재 지시 내용을 일러스트 스케치로 보강하여 가독성을 높였고, 플로럴 패턴 뷔스티에의 가슴 볼륨 셔링과 뒷밴딩 조임 강도를 보정해 완벽한 슬림 핏 탑을 도출했습니다."
  },
  {
    id: "02-DOT-CHIFFON-JP",
    season: "S/S",
    code: "#02-DOT CHIFFON JUMPER",
    handDrawing: true,
    handSpecImage: specChiffonHand,
    vectorImage: specChiffonVector,
    prodImage: prodChiffon,
    itemTitle: "S/S 도트 쉬폰 점퍼 (도트쉬폰JP)",
    details: [
      "투박한 과거 손작업지시서(왼쪽)를 명확한 선의 일러스트 도식화(가운데)로 깔끔하게 복원/재구축",
      "시스루 타입의 투명 도트 쉬폰 겉감(폴리100%) 사양 및 앞 중심 지퍼 디자인 봉제",
      "넥 라인, 소매단, 밑단 부분 탄탄한 3인치폭 리브 배색 시보리(폴리100% 2x2 골) 적용"
    ],
    analysis: "실무의 손작지 스케치를 일러스트로 직접 완성하여 정보 전달력을 끌어올렸으며, 홑겹 쉬폰과 리브 시보리를 안정적으로 결합해 시크한 도트 시스루 점퍼를 선보였습니다."
  },
  {
    id: "03-LEBLANC-BLOUSE",
    season: "S/S",
    code: "#03-LEBLANC FLORAL BLOUSE",
    handDrawing: true,
    handSpecImage: specLeblancHand,
    vectorImage: specLeblancVector,
    prodImage: prodLeblanc,
    itemTitle: "S/S 르블랑 쉬폰 블라우스 (르블랑 BL)",
    details: [
      "과거 손작업지시서(왼쪽)의 흐릿한 스케치를 깔끔하게 일러스트 도식화(가운데)로 복원/재구축",
      "넥 하이밴드 카라 및 뒷목/양쪽 소매 끝단 리본(끈) 여밈 페미닌 디테일 셔링 가공 설계",
      "은은한 잔꽃무늬가 프린팅된 르블랑꽃 쉬폰 겉감(폴리100% 56\") 요척(2y) 정밀 계산 및 밑단 미쯔마끼 봉제"
    ],
    analysis: "실무의 옛 손작업지시서를 일러스트 도식화(가운데)로 깔끔하게 복원하여 하였으며 잔꽃무늬 쉬폰의 드레이프 성질과 소매 리본 주름 밸런스를 살려 완성도 높은 하이넥 쉬폰 블라우스를 제조했습니다."
  },
  {
    id: "04-MESH-JP",
    season: "S/S",
    code: "#04-MESH JUMPER",
    specImage: specMesh,
    prodImage: prodMesh,
    itemTitle: "S/S 망사 점퍼 (STYLE NO. SRCI201901)",
    details: [
      "소매기장(-2\") 및 밑단 둘레(43\") 패턴 비율 보정",
      "밑단 스토퍼+스트링 끈 위치 변경(양와끼 안쪽 나나인치 작업)",
      "두겹 시보리 리브 마감 및 면/나일론 망사 원단 요척 핸들링"
    ],
    analysis: "망사 원단의 특수 봉제 사양과 스트링 부자재 위치를 정밀 보정하여 활동성과 스포티한 핏감을 완성했습니다."
  },
  {
    id: "05-DIGITAL-PRINT-TEES",
    season: "S/S",
    code: "#05-DIGITAL PRINT TEE SERIES",
    specImages: [specPrintTee, specFlowerTee],
    prodImages: [prodPrintTee, prodFlowerTee],
    itemTitle: "S/S 디지털 나염 T셔츠 시리즈 (SRCI201101 & SRCI201102)",
    details: [
      "뒤단작나염T: 고해상도 그래픽 디지털 나염, 뒤단작 마감 및 총장/어깨 수치 보정",
      "꽃나염퍼프T: 수채화 꽃 디지털 나염, 어깨 퍼프 셔링 볼륨 및 넥라인 두줄 스티치",
      "고품질 디지털 나염 공정 핸들링 및 면/텐셀/스판 원단(58\") 요척 정밀 관리"
    ],
    analysis: "디지털 나염 프린팅 기술을 활용하여 그래픽 아트워크와 드레이프 퍼프 실루엣을 한 번에 완성한 S/S 나염 T셔츠 시리즈 기획입니다."
  },
  {
    id: "06-RIBBED-POLO-TEE",
    season: "S/S",
    code: "#06-RIBBED COLLAR POLO TEE",
    specImage: specRibPolo,
    prodImage: prodRibPolo,
    itemTitle: "S/S 골지 배색 단작T (STYLE NO. SRCI101102)",
    details: [
      "카라 및 앞단작 화이트 배색 처리 포인트 (면100% 배색 원단)",
      "소매기장(+2\") 맞춤 및 총장(+1\" -> 23\"), 앞목/뒷목 깊이 파개 패턴 수정",
      "어깨 넓이(-1/2\" -> 13\") 및 가슴/암홀 축소 그레이딩 보정으로 라인 들뜸 해결"
    ],
    analysis: "소라색 골지 니트 바디에 화이트 단작 배색을 더해 스포티한 감성을 연출하고, 어깨 및 암홀 들뜸 현상을 정밀하게 그레이딩 보정하여 슬림한 밀착 핏을 구현했습니다."
  },
  {
    id: "07-STRIPE-TEE",
    season: "S/S",
    code: "#07-STRIPE UNBALANCE TEE",
    handDrawing: true,
    handSpecImage: specStripeHand,
    vectorImage: specStripeVector,
    prodImage: prodStripe,
    itemTitle: "S/S 스트라이프 언밸런스 T셔츠 (단가라 언발 T)",
    details: [
      "과거 손작업지시서(왼쪽)를 깔끔한 일러스트 도식화(가운데)로 재구축하여 가독성 강화",
      "앞뒤 밑단 언밸런스 기장 차이 및 옆트임 봉제 설계, 넥 라인 및 소매/밑단 삼봉 마감 공정 사양 적용",
      "코튼 100% 싱글/특양면 니트 원단(요척 0.9y) 및 스트라이프 간격 밸런스 조정 핸들링"
    ],
    analysis: "기존의 손작지를 일러스트로 도식화하여 작업하면서 최신 포맷에 최적화하였고, 옆선 트임과 단가라 스트라이프 매칭 퀄리티를 섬세하게 보정하여 트렌디한 언밸런스 탑을 생산해냈습니다."
  },
  {
    id: "08-CRINKLE-BLOUSE",
    season: "S/S",
    code: "#08-CRINKLE BLOUSE",
    specImage: specCrinkleBlouse,
    prodImage: prodCrinkleBlouse,
    itemTitle: "S/S 바스락 블라우스 (STYLE NO. SRCI200905)",
    details: [
      "네이비 원단 컬러 매칭 및 1\"폭 밑단 말아박기 가공 사양",
      "밑단 안쪽에 아일렛(3호) 및 돼지코스토퍼(흑니켈)+스트링 장착 (실루엣 셔링 조절)",
      "기장(+1/2\" -> 22.1/2\") 및 소매기장(+1/4\" -> 13\") 연장 보정, 소매부리 맞주름 손주름 2개 마감"
    ],
    analysis: "나일론/면 스판 바스락 원단의 청량한 질감을 살려 스포티한 핏을 연출하고, 밑단 스트링&스토퍼를 사용자의 체형에 맞게 주름 분량을 조절할 수 있도록 기획했습니다."
  },
  {
    id: "09-BLOUSE",
    season: "S/S",
    code: "#09-HALF PLACKET BLOUSE",
    specImage: specBlouse,
    prodImage: prodBlouse,
    itemTitle: "S/S 반탁카라 블라우스 (STYLE NO. SRCI200904)",
    details: [
      "앞목깊이(-1/2\") 및 애리둘레 파기 작업으로 편안한 착용감 확보",
      "소매부리(+1\") 및 가슴/암홀 라인 그레이딩 수정",
      "어깨 & 뒤 3\" 넓이 셔링 분량 조절로 드레이프 감성 완성"
    ],
    analysis: "목선 깊이와 셔링 분량을 섬세하게 조율하여 여성스럽고 드레시한 실루엣을 완성한 S/S 시그니처 블라우스입니다."
  },
  {
    id: "010-LINEN",
    season: "S/S",
    code: "#010-LINEN VEST",
    specImage: specLinen,
    prodImage: prodLinen,
    itemTitle: "S/S 린넨조끼 (STYLE NO. SRCI201001)",
    details: [
      "뒤트임 및 도지주기 수정을 반영하여 핏감 개선",
      "암홀 및 전체 해리작업으로 총장 30\" 밸런스 조정",
      "원단(58\") 요척(1.8y) 및 부자재 소요량 정밀 산출 데이터 관리"
    ],
    analysis: "원단(린넨) 특성에 맞춘 해리작업과 패턴 수정을 반영하여 핏감과 마감 완성도를 극대화했습니다."
  },
  {
    id: "011-TIERED-CARDIGAN",
    season: "S/S",
    code: "#011-TIERED RUFFLE CARDIGAN",
    handDrawing: true,
    handSpecImage: specCardiganHand,
    vectorImage: specCardiganVector,
    prodImage: prodCardigan,
    itemTitle: "S/S 3단 캉캉 프릴 가디건 (캉캉가디건)",
    details: [
      "투박했던 과거의 손도식화 작업지시서(왼쪽)를 세밀하고 일러스트 도식화 (가운데)로 복원/재구축",
      "앞판 3단 가로 프릴(캉캉) 레이어드 사양 적용 및 어깨 퍼프 슬리브 셔링 봉제 설계",
      "목둘레 랍빠 마감, 앞 마이 10mm단추 5개 셋팅 및 끝단 삼봉 스티치 가공 적용"
    ],
    analysis: "과거 실무진과 빠른 피드백을 위해 대충 그린 도식화를 일러스트로 재정리하였고, TCR 싱글 니트(폴리60% 면30% 레이온10% 60\")의 야들야들한 성향을 살려 3단 캉캉 카디건의 자연스러운 드레이프를 기획."
  },
  {
    id: "012-POCKET-STITCH-OPS",
    season: "S/S",
    code: "#012-POCKET STITCH ONE-PIECE",
    specImage: specStitchOps,
    prodImage: prodStitchOps,
    itemTitle: "S/S 포켓 스티치 원피스 (STYLE NO. SRCI200106)",
    details: [
      "아이보리 배색 실 스티치 봉제 & 크림칼라 3호 나일론 오링 지퍼 배색 포인트",
      "암홀(+1/4\") 및 소매부리/상동 품 확대 보정, 허리 끈폭(-1/4\") 및 끈길이 조정",
      "CN40수 평직 원단(면65% 나일론35% 55\") 요척(2.45y) 및 터널폭 보정"
    ],
    analysis: "다크 네이비 바디에 아이보리 배색 스티치와 지퍼 컬러를 일치시켜 포인트를 주고, 허리 끈 리브와 암홀 라인 핏을 섬세하게 다듬었습니다."
  },
  {
    id: "013-ZIPPER-LINE-OPS",
    season: "S/S",
    code: "#013-ZIPPER A-LINE DRESS",
    specImage: specLineOps,
    prodImage: prodLineOps,
    itemTitle: "S/S 지퍼 에이라인 원피스 (라인ops)",
    details: [
      "앞가슴 5\" 오링 니켈 노출 지퍼 여밈 디자인 및 뒤판 24\" 콘솔지퍼 이중 설계",
      "암홀 둘레(+1/4\") 소매통 확장 및 소매단(+3/4\"), 허리둘레(+1/2\") 그레이딩 편차 보정 피팅",
      "앞뒤 사이바 라인을 1/4\"씩 안쪽으로 당겨 스커트 턱(주름) 볼륨 분량 조율 및 실루엣 최적화"
    ],
    analysis: "앞 지퍼 디테일의 포인트와 A라인 드레이프가 특징인 원피스입니다. 가슴과 암홀, 허리 피팅 편차를 다이내믹하게 그레이딩하여 움직임이 편안하면서도 슬림한 허리 실루엣을 완벽하게 구현했습니다."
  },
  {
    id: "014-BACK-BUTTON-JK",
    season: "S/S",
    code: "#014-NAVY BACK BUTTON JACKET",
    specImage: specBackbuttonJk,
    prodImage: prodBackbuttonJk,
    itemTitle: "S/S 네이비 뒷단추 재킷 (뒷단추 JK)",
    details: [
      "앞여밈 단추 2개 사양 적용 및 가슴/허리 피팅 보정을 위해 앞단추 위치 1/2\" 상향 그레이딩 조정",
      "카라 반달부 폭 1/8\" 축소 및 뒤중심 여밈 분량 축소를 통한 네크라인 들뜸 현상 제어",
      "안감 없는 홑겹 재킷의 깔끔한 내부 마감을 위한 몸판 동색 다후다 원단(요척 1y) 전면 해리 봉제 테이핑 가공"
    ],
    analysis: "카라 네크라인과 앞단추 밸런스 피팅 수정사항을 공정에 면밀히 지시하여 단정하면서도 모던한 테일러드 칼라 실루엣을 구현하였고, 암홀/소매 안쪽 시접 부위를 해리 테이프로 마감해 완성도 높은 홑겹 슬리브 재킷을 제조했습니다."
  },
  {
    id: "015-FLORAL-HOODY-SET",
    season: "S/S",
    code: "#015-FLORAL HOODY & SHORTS SETUP",
    handDrawing: true,
    handSpecImages: [specFloralHoodyHand, specFloralShortsHand],
    vectorImage: specFloralSetupVector,
    prodImage: prodFloralSetup,
    itemTitle: "S/S 플로럴 미니쮸리 후드 셋업 세트 (꽃후드JP & 꽃반바지)",
    details: [
      "[꽃후드집업] 후드 2겹(겉 꽃가라, 안 무지) 구성, 21\" 오픈 지퍼 사양 및 캥거루 포켓 입구 시보리(리브) 배색",
      "[꽃반바지] 허리 오비 밴딩 및 나나인치(단추구멍)+무지 조절 스트링 배색, 옆선 주머니 주머니입구 배색 스펙",
      "상하의 공용 겉감(미니쮸리 코튼80% 폴리20%), 시보리 리브 및 후드 안감/스트링 부자재 무지 컬러 매칭"
    ],
    analysis: "과거에 수기로 각각 작성했던 후드 점퍼와 반바지 지시서 2장을 일러스트 도식화 세트로 깔끔히 재구성하였으며, 플라워 전면 나염과 크림 배색 시보리의 톤&톤 매칭을 잡아 셋업을 제안했습니다."
  },

  // ==================== F/W  ====================
  {
    id: "016-EMBROIDERY-SHIRT",
    season: "F/W",
    code: "#016-BACK EMBROIDERY SHIRT",
    specImage: specEmbroideryShirt,
    prodImage: prodEmbroideryShirt,
    itemTitle: "F/W 뒤자수 셔츠 (STYLE NO. SRCI102202)",
    details: [
      "뒤판 요크 절개선 아래 배색 1도 자수(Something Rare but Cozy) 포인트",
      "뒤 절개선 위치 조정(NP 기준 1\" 밑으로 내려 7\" 완성)으로 자수 밸런스 확보",
      "소매기장(-1.1/2\" -> 21\"), 소매부리(+1\" -> 9.1/2\") 수정 및 드롭 숄더 어깨 패턴 보정"
    ],
    analysis: "소프트한 레이온/나일론 겉감에 뒤 요크선 위치를 낮추어 백 자수 레터링의 시각적 안정감을 주었고, 어깨선이 자연스럽게 가라앉는 루즈 핏 셔츠를 완성했습니다."
  },
  {
    id: "017-CHECK",
    season: "F/W",
    code: "#017-CHECK SHIRT",
    specImage: specCheck,
    prodImage: prodCheck,
    itemTitle: "F/W 모직 체크남방 (STYLE NO. SRCB402202)",
    details: [
      "와끼 및 소매 패턴 체크 무늬 정밀 매칭",
      "어깨 라인 자연스럽게 떨어지도록 패턴 라인 보정 및 암홀 울음 현상 완화",
      "모직 체크 원단(58\") 요척 및 봉제 사양 정밀 관리"
    ],
    analysis: "모직 원단의 질감과 패턴 체크 무늬를 완벽히 일치시키고, 어깨/암홀 핏의 자연스러운 떨어짐을 실현하여 완제품 완성도를 끌어올렸습니다."
  },
  {
    id: "018-CORDUROY-PANTS",
    season: "F/W",
    code: "#018-CORDUROY PANTS SERIES",
    specImages: [specBootcut, specBaggy],
    prodImages: [prodBootcut, prodBaggy],
    itemTitle: "F/W 골덴 팬츠 시리즈 (부츠컷 & 배기 핏 / SRCB400803 & SRCB400802)",
    details: [
      "부츠컷팬츠: 올림사카 원단 결 및 앞주머니 디자인 보정, 16골 스판 골덴 슬림 부츠컷 핏",
      "배기바지: 8골 골덴스판 원단, 주머니 속주머니 변경 및 사카 올림사카 결 보정",
      "뒤허리 1.1/2\" 오비 고무밴드 및 뎅고 스티치 고인치 마감 사양 완벽 핸들링"
    ],
    analysis: "코듀로이 원단 결 방향(올림사카)을 통일하여 슬림 부츠컷 라인과 볼륨감 있는 배기 팬츠 두 가지 실루엣을 한 번에 제시한 코듀로이 팬츠 라인업 기획입니다."
  },
  {
    id: "019-BRUNO-SET",
    season: "F/W",
    code: "#019-BRUNO CHECK TWO-PIECE SET",
    specImages: [specBrunoTop, specBrunoSk],
    prodImage: prodBrunoSet,
    itemTitle: "F/W 브루노 체크 쟈가드 투피스 세트 (SRCB301104 & SRCB300704)",
    details: [
      "상의: 소매/몸판 와끼 체크 패턴 매칭 & 1도 자수(SRC) 포인트, 총장 24\" 보정",
      "하의: 1.1/2\" 오비 고무밴드 처리, 힙~밑단 전체품(+2\") 및 허리(+1/2\") 그레이딩",
      "브루노 쟈가드 메란지 원단 상하 셋업 요척 및 시보리 부자재 완벽 핸들링"
    ],
    analysis: "상하 세트 품목에 맞춰 상의와 하의 작업지시서를 모두 구성하고, 체크 패턴 무늬와 라인 편차를 정밀하게 맞춰 셋업 실루엣의 완성도를 극대화했습니다."
  },
  {
    id: "020-NAVY-SUIT-SET",
    season: "F/W",
    code: "#020-NAVY DOUBLE SUIT SETUP",
    specImages: [specNavyJk, specNavyPt],
    prodImages: [prodNavyJk, prodNavyPt],
    itemTitle: "F/W 네이비 더블 수트 셋업 세트 (더블JK: SRCI100503 / 일자PT: SRCI100802)",
    details: [
      "[더블재킷] 기장 축소(-1/2\" -> 16\" 완성) 및 소매부리 확대(+1/4\" -> 10.3/4\"), 단추 위치 패턴 수정 및 일반 단추 사양 변경",
      "[일자바지] 허리(-1/2\" -> 15\"), 힙(-1/2\" -> 38\"), 밑단부리(-1/4\" -> 7.3/4\") 축소 그레이딩 및 레직기 작업 시 힙 상단 다림질 강도 약화",
      "재킷과 팬츠 공용 겉감(폴리67% 울28% 스판5% 52\"), 재킷 전면 심지/어깨패드 부자재 스펙 제어 및 팬츠 둥근 오비 안쪽 바이어스 처리"
    ],
    analysis: "울 혼방 네이비 원단을 활용한 셋업 세트 기획으로, 더블 재킷의 칼라 기장 밸런스와 일자핏 슬랙스의 레직기(칼주름) 강도를 세심하게 다듬어 깔끔한 실루엣의 비즈니스 셋업 수트를 완성했습니다."
  },
  {
    id: "021-CELEB-JACKET",
    season: "F/W",
    code: "#021-CELEB BINDING JACKET",
    specImage: specCelebJk,
    prodImage: prodCelebJk,
    itemTitle: "F/W 셀럽 배색 바인더 재킷 (STYLE NO. SRCB400503)",
    details: [
      "애리, 앞단작, 밑단, 소매부리, 포켓 입구 30mm 면생지 바인더 배색 마감",
      "밑단 테이프 선박음 후 앞단작을 마지막에 얹어 박아 끝단 단작 마감 처리 보정 (샘플의 끝단 단점 극복)",
      "단추(22mm) 위치를 랍빠 끝선 기준 1\" 이격 그레이딩, 암홀 주름 및 안감 심지 보정"
    ],
    analysis: "카멜 컬러 겉감에 아이보리 바인더 배색 디테일을 적용하고, 봉제 순서(밑단 선가공 후 단작 결합)를 바로잡아 기성 완제품의 가장자리 마감 퀄리티를 최상으로 올렸습니다."
  },
  {
    id: "022-TWEED-JK",
    season: "F/W",
    code: "#022-DETACHABLE COLLAR TWEED JACKET",
    specImage: specTweed,
    prodImage: prodTweed,
    itemTitle: "F/W 트위드 탈부착 카라 재킷 (STYLE NO. SRCI100501)",
    details: [
      "무지 배색 탈부착 애리(카라) 구조 설계 및 어깨 실고리 고정 사양",
      "애리 파기(+1/4\") 및 밑단 둘레(42\") 수치 보정, 암홀 울음 방지 봉제",
      "울/폴리 트위드 겉감 및 다후다 안감, 단추(21m 5ea) 및 어깨패드 스펙 핸들링"
    ],
    analysis: "탈부착 카라 디테일을 통해 2WAY 스타일링이 가능하도록 패턴을 기획하고, 트위드 원단의 조직감과 암홀 실루엣을 정교하게 다듬었습니다."
  },
  {
    id: "023-LEATHER-JP",
    season: "F/W",
    code: "#023-FAUX LEATHER JUMPER",
    specImage: specLeather,
    prodImage: prodLeather,
    itemTitle: "F/W 레자 점퍼 (STYLE NO. SRCI101903)",
    details: [
      "1차 샘플(오른쪽) 검수 후 플라켓 위치(오른쪽->왼쪽) 패턴 수정",
      "밑단 리브폭(2\")과 몸판 기장(23\"), 밑단 전체 둘레(40\") 밸런스 보정",
      "습식 인조가죽(레더) 원단 및 트월 안감, 5호니켈 오픈지퍼/돗도 부자재 스펙"
    ],
    analysis: "1차 샘플(오른쪽 착장컷) 검수 후 플라켓 배치 방향을 왼쪽에 달도록 재정비하였으며, 카라 선과 밑단 둘레 수치를 지시서 스펙대로 완성했습니다."
  },
  {
    id: "024-COLORBLOCK-TURTLE-JP",
    season: "F/W",
    code: "#024-COLORBLOCK TURTLE JUMPER",
    specImage: specTurtle,
    prodImage: prodTurtle,
    itemTitle: "F/W 배색 터틀 점퍼 (STYLE NO. SRCI101901)",
    details: [
      "1차 샘플(오른쪽)의 소매 화이트 배색을 최종 생산(메인)에서 몸판과 동일한 컬러로 변경 통일",
      "애리 높이(-1c -> 6c) 및 앞목깊이(+1/4\") 수정, 소매기장(-1\") 보정",
      "나일론 트윌 스판 겉감 및 다후다 안감, 3호니켈 오픈지퍼 및 돗도/스토퍼/스트링 사양"
    ],
    analysis: "1차 피팅 샘플 검수 후 소매 배색을 덜어내어 보다 정돈된 배색 밸런스를 구축하였고, 넥 라인(터틀 애리) 높이와 밑단 품을 조정해 완성도를 높였습니다."
  },
  {
    id: "025-MEMORY-HOOD-JP",
    season: "F/W",
    code: "#025-MEMORY HOODED JACKET",
    specImage: specMemoryHoody,
    prodImage: prodMemoryHoody,
    itemTitle: "F/W 메모리 후드 사파리 점퍼 (메모리후드JP)",
    details: [
      "후드 중심 폭 1/2\" 축소를 통한 들뜸 방지 및 볼륨 핏 개선, 후드 2겹 겹침 봉제 적용",
      "안쪽 허리라인 6mm 니켈유광 아일렛 타공, 터널 스티치 및 스토퍼+스트링 내장을 통한 셔링 실루엣 제어",
      "앞 윈드플랩 21mm 단추 밑 여분 추가 및 겉감 메모리 원단 재봉 시 우는 현상(덴싱) 그레이딩 방지 봉제"
    ],
    analysis: "실루엣 조절 드로우스트링과 이중 겹 후드가 매칭된 폴리 메모리 사파리 점퍼입니다. 1차 샘플 피팅 시 허리 앞쪽이 울며 뜨는 현상(덴싱)을 발견하여 패턴을 재조정하고 봉제 장력을 제어함으로써 시크한 핏을 완성했습니다."
  },
  {
    id: "026-DOUBLE-COAT",
    season: "F/W",
    code: "#026-DOUBLE HALF COAT",
    specImage: prodDoubleCoat,
    prodImage: specDoubleCoat,
    itemTitle: "F/W 더블 하프 코트 (STYLE NO. SRCB400305)",
    details: [
      "1차 샘플(오른쪽)의 하단 플랩 포켓을 최종 생산(메인)에서 제외하고 위 사선 구찌 주머니만 적용하도록 수정하여 심플한 라인 확보",
      "소매기장(+2\" -> 16\") 연장 및 암홀/소매부리 그레이딩(+1/4\")을 통한 소매통 자연스러운 볼륨 확보",
      "알파카 텍스처 겉감에 전면 실크 심지 보강, 뒤판 2온스 2\" 다이아 퀼팅 안감 믹스로 보온성 극대화"
    ],
    analysis: "1차 피팅 피드백을 수용하여 주머니 레이아웃을 간결하게 전면 개편(플랩 탈거, 사선 구찌 포켓만 유지)하였고, 뒤트임 벌어짐 방지 마감 및 퀼팅 안감 하이브리드 처리를 적용했습니다."
  },
  {
    id: "027-COLLAR-PADDING-JP",
    season: "F/W",
    code: "#027-COLLAR COLORBLOCK PADDING JUMPER",
    specImage: specCollarPadding,
    prodImage: prodCollarPadding,
    itemTitle: "F/W 배색 카라 패딩 점퍼 (배색카라패딩JP)",
    details: [
      "2\" 정방 다이아몬드 패턴의 3온스 퀼팅 패딩 바디 및 네크라인 반달카라 패턴 적용",
      "카라와 포켓 입구 부분 골덴(코듀로이) 배색 매칭 및 소매단 2.1/2\"W 시보리 리브 마감",
      "앞 지퍼 씹힘 방지 봉제 및 밑단 안쪽 스토퍼+스트링 설계 (나나인치 구멍 가공, 끈 처짐 방지)"
    ],
    analysis: "코듀로이 칼라와 다이아 퀼팅의 배색이 돋보이는 3온스 패딩 아우터입니다. 지퍼 개폐 시 원단이 물려 뜯기지 않도록 간격을 정밀 설계하였고, 밑단 스토퍼 사양을 보완하여 바람 투과율을 낮췄습니다."
  },
  {
    id: "028-CHECK-COLORBLOCK-PADDING",
    season: "F/W",
    code: "#028-CHECK COLORBLOCK QUILTED PADDING",
    specImage: specCheckPadding,
    prodImage: prodCheckPadding,
    itemTitle: "F/W 체크 배색 퀼팅 패딩 점퍼 (체크배색패딩점퍼)",
    details: [
      "4온스 다이아몬드 퀼팅 바디 및 상단 요크/하이넥 칼라 부분 울 90% 이중직 체크 배색 믹스 설계",
      "에리(칼라) 심지 한쪽 부착 제어 및 목넓이 0.5cm 확장 패턴 보정 (칼라가 살짝 벌어지는 자연스러운 넥라인)",
      "앞뒤 요크 연결선 와끼(옆선) 부분 1.1/4\" 하향 굴림 보정 및 소매 암홀 끝점 가슴선 채우기 패턴 튜닝"
    ],
    analysis: "하운드투스 체크 패턴의 울 요크 배색과 다이아 퀼팅이 절묘한 하이브리드된 4온스 패딩 점퍼입니다. 넥 칼라의 벌어지는 각도와 암홀 선이 만나는 부위의 패턴 공간을 입체적으로 튜닝하여, 어깨선이 부드럽게 떨어지는 내추럴 숄더 실루엣을 구현했습니다."
  },
  {
    id: "029-CORDUROY-JP",
    season: "F/W",
    code: "#029-CORDUROY JUMPER",
    specImage: specCorduroy,
    prodImage: prodCorduroy,
    itemTitle: "F/W 퀼팅골덴 점퍼 (STYLE NO. SRCB401904)",
    details: [
      "1차 샘플(오른쪽) 착장 검수 후 플라켓 방향(오른쪽->왼쪽) 및 폭(3\"->2\") 변경",
      "밑단 & 소매 시보리 리브 폭(-1\") 축소에 따른 몸판 기장 보정",
      "골덴 무지 안감 처리 및 지퍼 끝 마감, 돗도 부자재 스펙 배치"
    ],
    analysis: "1차 샘플(오른쪽 착장컷)의 플라켓 방향과 폭을 지시서 수치대로 변경 보정하고, 시보리 리브 폭 축소에 맞춰 몸판 총장 비율을 재설계했습니다."
  },
  {
    id: "030-PADDING-COAT",
    season: "F/W",
    code: "#030-LONG PADDED COAT",
    specImage: specPadding,
    prodImage: prodPadding,
    itemTitle: "F/W 항아리패딩 롱 코트 (STYLE NO. SRCI101403)",
    details: [
      "어깨 넓이 보정(18\") 및 구찌 주머니 위치 1/2\" 중심 이전",
      "앞지퍼 착장 시 뒤판 기장 들뜸 현상 편차 수정",
      "3온스 항아리 퀼팅 원단 & 트월 안감, 아크릴 시보리 조합"
    ],
    analysis: "지퍼 마감시 착장 밸런스와 뒤판 기장 편차를 보정하고, 어깨라인과 주머니 위치를 재정비하여 롱 패딩 실루엣을 기획했습니다."
  }
];

const AnimatedHeroTitle = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      // 텍스트 분할 애니메이션
      const mm = gsap.matchMedia();
      let split;

      const createAnimation = () => {
        if (split) split.revert();
        split = new SplitText(containerRef.current.querySelectorAll("span"), { type: "chars" });

        mm.add(
          {
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)",
          },
          (context) => {
            const { isMobile } = context.conditions;

            gsap.from(split.chars, {
              y: isMobile ? 15 : 50,
              opacity: 0,
              stagger: 0.03,
              ease: "power3.out",
              duration: 1,
              repeat: -1,
              repeatDelay: 1,
            });
          },
        );
      };

      createAnimation();

      window.addEventListener("resize", createAnimation);

      return () => {
        window.removeEventListener("resize", createAnimation);
        if (split) split.revert();
        mm.revert();
      };
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      <h1 className="hero-title">
        <span>믿음은 촘촘하게</span>
        <span>내일은 당당하게</span>
      </h1>
    </div>
  );
};

function App() {
  const [scrolled, setScrolled] = React.useState(false);
  const [seasonFilter, setSeasonFilter] = React.useState("ALL");
  const [currentWorkIndex, setCurrentWorkIndex] = React.useState(0);
  const form = useRef();

  // EmailJS 초기화
  React.useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      const missing = [];
      if (!serviceId) missing.push("SERVICE_ID");
      if (!templateId) missing.push("TEMPLATE_ID");
      if (!publicKey) missing.push("PUBLIC_KEY");
      
      alert(`환경 변수 누락: ${missing.join(", ")}. GitHub Secrets 설정을 확인해 주세요.`);
      return;
    }

    try {
      const result = await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      if (result.status === 200) {
        alert("이메일이 성공적으로 전송되었습니다!");
        e.target.reset();
      }
    } catch (error) {
      console.error("Email 전송 에러:", error);
      alert("전송 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    }
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 시즌 필터링 데이터
  const filteredItems = workLogItems.filter(
    (item) => seasonFilter === "ALL" || item.season === seasonFilter
  );

  const currentItem = filteredItems[currentWorkIndex];

  return (
    <div className={`portfolio-app ${scrolled ? "is-scrolled" : ""}`}>
      {/* Navigation */}
      <nav className="nav-container">
        <div className="nav-content">
          <div className="nav-left">
            <a href="#home" className={`nav-avatar ${scrolled ? "visible" : ""}`}>
              <img src={avatar} alt="Avatar" className="avatar-img" />
              <span>황정화</span>
            </a>
          </div>
          <div className={`nav-links-wrapper ${scrolled ? "is-scrolled" : ""}`}>
            <div className="nav-links">
              <a href="#work" className="nav-link">Projects</a>
              <a href="#about" className="nav-link">About</a>
              <a href="https://github.com/jjanga110279-del" target="_blank" rel="noopener noreferrer" className="nav-resume-btn">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <div className="hero-text-container">
              <div className="hero-text-row">
                <div className="hero-left">
                  <AnimatedHeroTitle />
                </div>
                <div className="hero-desc">
                  <div className="hero-profile">
                    <span className="hero-role">Fashion Designer</span>
                    <span className="hero-name">junghwa.HWANG</span>
                    <div className="hero-motto">
                      <span className="hero-motto-ko">
                        18년이 넘는 시간 동안 패션 현장의 한가운데서<br />
                        직접 발로 뛰며 옷의 시작과 끝을 함께해 왔습니다.<br />
                        몸으로 익힌 주인의식과 노련한 현장 해결 능력으로,<br />
                        귀사의 가장 단단하고 든든한 조력자가 되겠습니다.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about-section">
          <div className="about-bg"></div>
          <div className="about-container">
            <h2 className="about-title">About Me</h2>
            <div className="about-info-grid">
              <div className="info-block">
                <h3 className="info-title">인적사항</h3>
                <div className="info-row"><span className="info-label">이 름 :</span><span>황정화</span></div>
                <div className="info-row"><span className="info-label">나 이 :</span><span>1979.07.</span></div>
                <div className="info-row"><span className="info-label">거주지 :</span><span>서울시 강북구</span></div>
                <div className="info-row"><span className="info-label">휴대폰 :</span><span>010.5331.7174</span></div>
                <div className="info-row"><span className="info-label">이메일 :</span><span>jjanga110279@gmail.com</span></div>
              </div>
              <div className="info-block">
                <h3 className="info-title">학력 및 교육사항</h3>
                <div className="info-row">
                  <div className="info-date">25.10 - 26.04</div>
                  <span>생성형 AI를 활용한 반응형 웹콘텐츠 개발기획자 양성과정</span>
                </div>
                <div className="info-row" style={{ marginTop: "10px" }}>
                  <div className="info-date">96.03 - 98.2</div>
                  <span>신경여자실업고 의상학과 졸업</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creations Section: Real Work Log */}
        <section className="creations-section work-log-section">
          <div className="creations-container">
            <h2 className="creations-title">
              Real Work Log
              <span className="creations-subtitle">리오더와 생산 최적화 실무</span>
              <p className="creations-desc">
                <span>원단과 공장이 바뀌어도 안정적인 퀄리티와 원활한 리오더를 위해 재직 시절 작성한 실제 작업지시서입니다.</span>
                <span>단순 지시서 작성을 넘어 정확한 '단가 관리'와 '요척 계산' 데이터를 직접 핸들링하며, 생산 원가 절감과 공정 최적화를 주도하는 실무형 디렉터로서의 역량을 담았습니다.</span>
              </p>
            </h2>

            {/* 시즌 필터 버튼들 */}
            <div className="season-filters">
              {["ALL", "S/S", "F/W"].map((season) => (
                <button
                  key={season}
                  className={`filter-btn ${seasonFilter === season ? "active" : ""}`}
                  onClick={() => {
                    setSeasonFilter(season);
                    setCurrentWorkIndex(0);
                  }}
                >
                  {season}
                </button>
              ))}
            </div>

            {/* Carousel Container */}
            {filteredItems.length > 0 && (
              <div className="work-log-carousel">
                {currentItem.handDrawing ? (
                  /* 손작지 레이아웃 (3단 뷰어) */
                  <div className="work-log-card hand-drawing-layout">
                    <div className="hand-drawing-cols">
                      {/* 1단: 손작지(들) */}
                      <div className="work-log-col spec-col">
                        <div className="work-log-col-header">
                          <span className={`season-badge ${currentItem.season === "F/W" ? "fw-badge" : "ss-badge"}`}>
                            {currentItem.season}
                          </span>
                          <span className="col-label">ORIGINAL SKETCH (손작지)</span>
                        </div>
                        <div className="work-log-img-box">
                          {currentItem.handSpecImages ? (
                            <div className="multi-spec-container">
                              {currentItem.handSpecImages.map((img, idx) => (
                                <img key={idx} src={img} alt={`Spec Sheet ${idx + 1}`} className="work-log-img multi-spec-img" />
                              ))}
                            </div>
                          ) : (
                            <img src={currentItem.handSpecImage} alt="Original Sketch" className="work-log-img" />
                          )}
                        </div>
                      </div>

                      {/* 2단: 일러스트 도식화 */}
                      <div className="work-log-col vector-col">
                        <div className="work-log-col-header">
                          <span className="col-label">VECTOR SKETCH (일러스트)</span>
                        </div>
                        <div className="work-log-img-box">
                          <img src={currentItem.vectorImage} alt="Vector Sketch" className="work-log-img" />
                        </div>
                      </div>

                      {/* 3단: 완제품 샘플 */}
                      <div className="work-log-col prod-col">
                        <div className="work-log-col-header">
                          <span className="col-label">FINAL PRODUCTION (샘플)</span>
                        </div>
                        <div className="work-log-img-box">
                          <img src={currentItem.prodImage} alt="Final Production" className="work-log-img" />
                        </div>
                      </div>
                    </div>

                    {/* 하단 설명 및 분석 */}
                    <div className="hand-drawing-footer">
                      <div className="work-log-info-box">
                        <h4 className="info-box-title">Construction Details</h4>
                        <ul className="info-box-list">
                          {currentItem.details.map((item, idx) => (
                            <li key={idx}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="work-log-info-box">
                        <h4 className="info-box-title">Result Analysis</h4>
                        <p className="info-box-quote">"{currentItem.analysis}"</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* 일반 2단 레이아웃 */
                  <div className="work-log-card">
                    {/* Left Column: Spec Sheet */}
                    <div className="work-log-col spec-col">
                      <div className="work-log-col-header">
                        <span className={`season-badge ${currentItem.season === "F/W" ? "fw-badge" : "ss-badge"}`}>
                          {currentItem.season}
                        </span>
                        <span className="col-label">SPEC SHEET: {currentItem.code}</span>
                      </div>
                      <div className="work-log-img-box">
                        {currentItem.specImages ? (
                          <div className="multi-spec-container">
                            {currentItem.specImages.map((img, idx) => (
                              <img key={idx} src={img} alt={`Spec Sheet ${idx + 1}`} className="work-log-img multi-spec-img" />
                            ))}
                          </div>
                        ) : (
                          <img src={currentItem.specImage} alt="Spec Sheet" className="work-log-img" />
                        )}
                      </div>
                      <div className="work-log-info-box">
                        <h4 className="info-box-title">Construction Details</h4>
                        <ul className="info-box-list">
                          {currentItem.details.map((item, idx) => (
                            <li key={idx}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Column: Final Production */}
                    <div className="work-log-col prod-col">
                      <div className="work-log-col-header">
                        <span className="col-label">FINAL PRODUCTION</span>
                      </div>
                      <div className="work-log-img-box">
                        {currentItem.prodImages ? (
                          <div className="multi-spec-container">
                            {currentItem.prodImages.map((img, idx) => (
                              <img key={idx} src={img} alt={`Final Production ${idx + 1}`} className="work-log-img multi-spec-img" />
                            ))}
                          </div>
                        ) : (
                          <img src={currentItem.prodImage} alt="Final Production" className="work-log-img" />
                        )}
                      </div>
                      <div className="work-log-info-box">
                        <h4 className="info-box-title">Result Analysis</h4>
                        <p className="info-box-quote">"{currentItem.analysis}"</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Carousel Controls */}
                <div className="work-log-controls">
                  <span className="carousel-indicator">
                    {currentWorkIndex + 1} / {filteredItems.length}
                  </span>
                  <div className="carousel-buttons">
                    <button
                      className="carousel-btn prev-btn"
                      onClick={() => setCurrentWorkIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1))}
                      aria-label="Previous work log"
                    >
                      &#10094;
                    </button>
                    <button
                      className="carousel-btn next-btn"
                      onClick={() => setCurrentWorkIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1))}
                      aria-label="Next work log"
                    >
                      &#10095;
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Creations Section: Designer's Taste */}
        <section className="creations-section">
          <div className="creations-container">
            <h2 className="creations-title">
              Design Sketch
              <span className="creations-subtitle">새로운 도구와 끊임없는 도전</span>
              <p className="creations-desc">
                오랜 현장 경력에 안주하지 않고, 디지털 툴인 Procreate와 Adobe Illustrator를 새롭게 익히며 개인적으로 선호하는 감각적인 패션 스타일과 트렌디한 도식화 아트워크를 끊임없이 연구해 온 기록입니다. 현장에서 오차 없는 완성도를 만들어내는 노련함에 배움의 열정을 더하여, 함께하는 팀원들과 열린 마음으로 소통하며 시너지를 만들어가고자 합니다.
              </p>
            </h2>
            <div className="creations-list">
              {[card, card1, card2, card3, card4, card5, card6, card7, card8, card9].map((img, i) => (
                <div key={i} className={`creation-card c-${i}`}>
                  <img src={img} alt={`Creation ${i}`} className="creation-img" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="work-header">
            <h2>A scene from my<br />project the <span>result</span></h2>
          </div>
          <div className="projects-grid">
            <a href="https://jjanga110279-del.github.io/project-A/" target="_blank" rel="noopener noreferrer" className="project-card">
              <div className="project-image"><img src={projectA} alt="Project-A" /></div>
              <div className="project-info">
                <span className="project-category">웹 퍼블리싱 구조를 이해하고 구현한 HTML·CSS 기반의 여성복 쇼핑몰 홈화면 UI 디자인</span>
                <h3 className="project-title">Project-A</h3>
              </div>
            </a>
            <a href="https://pepi-a.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-card">
              <div className="project-image"><img src={projectB} alt="Project-B" /></div>
              <div className="project-info">
                <span className="project-category">React와 Tailwind를 활용하여 이커머스 전개 프로세스를 직접 구축한 여성복 쇼핑몰 웹 기획</span>
                <h3 className="project-title">Project-B</h3>
              </div>
            </a>
            <a href="https://drive.google.com/file/d/19EDcxX4a-qSoU7hoAcRuP1uV2Y3g_L0W/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="project-card">
              <div className="project-image"><img src={projectC} alt="Project-C" /></div>
              <div className="project-info">
                <span className="project-category">Ai 기반 영상 제작</span>
                <h3 className="project-title">Project-C</h3>
              </div>
            </a>
            <a href="https://www.figma.com/proto/fHdlFl8mWWusKvY2j1Io1d/%EC%86%8C%EC%9A%B8%EB%B8%94%EB%A0%8C%EB%93%9C-%EB%94%94%EC%9E%90%EC%9D%B8%ED%8C%8C%EC%9D%BC-%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85?page-id=223%3A2021&node-id=453-721&p=f&viewport=412%2C1223%2C0.14&t=wVTWxVrCVKXR1Cza-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=522%3A3226" target="_blank" rel="noopener noreferrer" className="project-card">
              <div className="project-image"><img src={projectD} alt="Team Project" /></div>
              <div className="project-info">
                <span className="project-category">앱 리디자인 프로토타입</span>
                <h3 className="project-title">Team Project</h3>
              </div>
            </a>
          </div>
        </section>

        {/* Life Section */}
        <section className="life-section">
          <h2 className="life-title"><span>My life</span> beyond Pixels</h2>
          <div className="gallery-container">
            <div className="gallery-track">
              {[life1, life2, life3, life4, life5, life6, life7, life8].map((img, i) => (
                <div key={i} className={`gallery-item ${i % 2 === 0 ? 'g-odd' : 'g-even'}`}>
                  <img src={img} alt={`Life ${i}`} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer-section">
        <div className="footer-container">
          <div className="footer-links-grid">
            <div className="footer-col">
              <h3 className="footer-col-title">Explore</h3>
              <div className="footer-link-list">
                <a href="#home" className="footer-link">Home</a>
                <a href="#work" className="footer-link">Projects</a>
                <a href="#about" className="footer-link">About</a>
              </div>
            </div>
            <div className="footer-col contact-col">
              <h3 className="footer-col-title">Quick Message</h3>
              <form ref={form} onSubmit={sendEmail} className="contact-form">
                <input type="text" name="user_name" placeholder="Name" required className="contact-input" />
                <input type="email" name="user_email" placeholder="Email" required className="contact-input" />
                <textarea name="message" placeholder="Message" required className="contact-textarea" />
                <button type="submit" className="contact-submit-btn">Send Message</button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© Copyright 2026 by Junghwa.Hwang</span>
            <a href="mailto:jjanga110279@gmail.com">jjanga110279@gmail.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
