import './HomePage.css'

function HomePage() {
  return (
    <div className="company-page">
      <main className="company-content">
        <h1 className="company-title">주식회사 로그퍼블릭</h1>

        <p className="company-intro">
          주식회사 로그퍼블릭의 공식 홈페이지입니다.
          <br />
          앱서비스 개발 및 관련 서비스를 제공합니다.
        </p>

        <p className="company-notice">공고사항 : 현재 게시된 공고사항이 없습니다.</p>

        <dl className="company-info">
          <div>
            <dt>대표자</dt>
            <dd>정유준</dd>
          </div>
          <div>
            <dt>문의</dt>
            <dd>
              <a href="mailto:loguepublic@gmail.com">loguepublic@gmail.com</a>
            </dd>
          </div>
          <div>
            <dt>사업장 소재지</dt>
            <dd>대전광역시 유성구 유성대로822번길 36-20, 4층(장대동)</dd>
          </div>
          <div className="company-info-group">
            <div>
              <dt>사업자 등록번호</dt>
              <dd>176-81-03676</dd>
            </div>
            <div>
              <dt>법인 등록번호</dt>
              <dd>160111-0072088</dd>
            </div>
          </div>
        </dl>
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
