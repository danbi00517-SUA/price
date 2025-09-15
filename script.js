// 초기 드롭다운 옵션 채우기
window.onload = function() {
  const companies = [...new Set(prices.map(p => p.업체))];
  const papers = [...new Set(prices.map(p => p.종이))];
  const bindings = [...new Set(prices.map(p => p.제본))];

  const companySelect = document.getElementById("company");
  const paperSelect = document.getElementById("paper");
  const bindingSelect = document.getElementById("binding");

  companies.forEach(c => {
    let option = document.createElement("option");
    option.value = c;
    option.textContent = c;
    companySelect.appendChild(option);
  });

  papers.forEach(p => {
    let option = document.createElement("option");
    option.value = p;
    option.textContent = p;
    paperSelect.appendChild(option);
  });

  bindings.forEach(b => {
    let option = document.createElement("option");
    option.value = b;
    option.textContent = b;
    bindingSelect.appendChild(option);
  });
};

function calculate() {
  const company = document.getElementById("company").value;
  const paper = document.getElementById("paper").value;
  const printType = document.getElementById("printType").value;
  const pages = parseInt(document.getElementById("pages").value);
  const binding = document.getElementById("binding").value;

  const item = prices.find(p => 
    p.업체 === company &&
    p.종이 === paper &&
    p.제본 === binding
  );

  if (!item) {
    document.getElementById("result").innerHTML = "<b>해당 조건의 단가 정보를 찾을 수 없습니다.</b>";
    document.getElementById("formula").innerText = "";
    return;
  }

  const unitPrice = item[printType]; // 선택한 출력 단가
  const pageCost = unitPrice * pages; // 출력비용
  const bindingCost = item.제본비용; // 제본비용
  const subtotal = pageCost + bindingCost; // 소계
  const total = Math.round(subtotal * 1.1); // 부가세 포함


  document.getElementById("result").innerHTML = `
    <div><b>${company} 계산 결과</b></div>
    <br>
       ✅ <b>총액(부가세 포함): ${total.toLocaleString()}원</b><br>
           <br>
    📄 종이: ${paper}<br>
    🖨 출력: ${printType}<br>
    📚 제본: ${binding}<br>
    📑 페이지: ${pages}p<br><br>
    단가(${printType}): ${unitPrice} × ${pages} = ${pageCost.toLocaleString()}원<br>
    제본비용: ${bindingCost.toLocaleString()}원<br>
    소계: ${subtotal.toLocaleString()}원<br>
 
  `;

  document.getElementById("formula").innerText = ""; // 별도의 공식 출력은 제거
}
