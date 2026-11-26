import './HomePage.css'

function HomePage() {
  return (
    <div className="company-page">
      <main className="company-content">
        <h1 className="company-title">주식회사 로그퍼블릭</h1>

        <p className="company-intro">주식회사 로그퍼블릭의 공식 홈페이지입니다.</p>

        <section className="company-notice">
          <h2 className="company-notice-title">[채권신고 최고 공고]</h2>
          <p className="company-notice-body">
            본 회사는 주주전원의 서면결의로 2026년 11월 23일 해산하였으므로, 본 회사에 대하여
            채권을 가지고 계신 분은 본 공고 게재 익일부터 2개월 이내(2027년 1월 27일까지)에 그
            채권액을 본 회사에 신고하여 주시기 바랍니다. 만약 위 기간 내에 신고하지 아니할
            때에는 청산에서 제외됩니다.
          </p>
          <dl className="company-notice-dates">
            <div>
              <dt>공고일자</dt>
              <dd>2026년 11월 26일</dd>
            </div>
            <div>
              <dt>신고기간</dt>
              <dd>2026년 11월 27일 ~ 2027년 1월 27일</dd>
            </div>
          </dl>
        </section>

        <address className="company-info">
          <strong className="company-info-name">주식회사 로그퍼블릭</strong>
          <dl>
            <div>
              <dt>본점</dt>
              <dd>대전광역시 유성구 유성대로822번길 36-20, 4층(장대동)</dd>
            </div>
            <div>
              <dt>청산인</dt>
              <dd>정유준</dd>
            </div>
            <div>
              <dt>문의</dt>
              <dd>
                <a href="mailto:loguepublic@gmail.com">loguepublic@gmail.com</a>
              </dd>
            </div>
          </dl>
        </address>
      </main>
    </div>
  )
}

/*
 * 기존 루트 화면 (보관용)
 *
 * function HomePage() {
 *   return (
 *     <div className="home-page">
 *       <div className="home-content">
 *         <div className="logo-section">
 *           <h1>Logue</h1>
 *           <p>당신을 나타내는 단 하나의 책장</p>
 *         </div>
 *         <div className="info-section">
 *           <p>앱에서 생성된 프로필 링크로 접속하세요.</p>
 *           <p>예: /username</p>
 *         </div>
 *       </div>
 *     </div>
 *   )
 * }
 */

export default HomePage
