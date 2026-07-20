// 상단 대 메뉴 구성
document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('side-menu');
    const trigger = document.getElementById('menu-trigger');

    // 캐릭터 클릭 시 메뉴 토글
    trigger.addEventListener('click', () => {
        menu.classList.toggle('active');
    });

    // 메뉴 외부 클릭 시 닫기 (선택 사항)
    document.addEventListener('click', (event) => {
        const isClickInside = menu.contains(event.target);
        if (!isClickInside && menu.classList.contains('active')) {
            menu.classList.remove('active');
        }
    });
});

// 등장인물 소개
const images = document.querySelectorAll('.character-image');
const descs = document.querySelectorAll('.character');
images.forEach(img => {
    img.addEventListener('click', () => {
        descs.forEach(desc => {
            desc.style.display = 'none';
        }); // 모든 설명 숨기기

        const className = img.classList[1].split(".")[0].replace("_img", "_desc"); // 예: 'mori_img' -> 'mori_desc'
        const desc = document.querySelector(`.${className}`);
        desc.style.display = desc.style.display === 'block' ? 'none' : 'block';
    });
});

// 모리의 여정 
const chapterData = {
    1: {
        title: '보육원 — "혹시 이 사람이 나의 엄마일까?"',
        content: '익숙치 않은 생활에 적응하던 어느날 후원자에게 받은 선물들을 보며 조건 없는 사랑을 경험하고,' +
                 '친구가 엄마와 떠나는 모습을 보며 자신의 후원자가 엄마일지도 모른다는 희망을 품고 엄마를 만나기 위해 길을 떠납니다.',
        imgNote: '<div style="padding:10px"><img class="img_detail" src="./img/보육원1.png" width="300px">' + 
                 '<img class="img_detail" src="./img/보육원2.png" width="290px">' + 
                 '<img class="img_detail" src="./img/보육원3.png" width="280px">' + 
                 '<img class="img_detail" src="./img/보육원4.png" width="280px"></div>'
    },
    2: {
        title: '사막 — "엄마를 향한 첫 걸음"',
        content: '모리는 미지의 세계로 나아가며 사막을 지납니다. 이 구간은 작고 연약한 아이가 낯선 세계를 직접 건너는 모험의 시작이며,' + 
                ' 그 곳에서 만난 라이더와 함께 엄마를 찾아서 떠나는 작은 발자국을 남깁니다.',
        imgNote: '<div style="padding:20px"><img class="img_detail" src="./img/사막1.png" width="310px">' + 
                 '<img class="img_detail" src="./img/라이더와첫만남.png" height="325px">' + 
                 '<img class="img_detail" src="./img/사막2.png" width="280px">' + 
                 '<img class="img_detail" src="./img/사막3.png" width="290px"></div>'
    },
    3: {
        title: '타운 — "낯선 세계에서 만난 사람들"',
        content: '라이더와 함께 도착한 타운. 모리는 세상의 다양한 존재를 접하며 여정을 확장하고 세상을 배우는 소중한 경험을 합니다.',
        imgNote: '<div style="padding:10px"><img class="img_detail" src="./img/타운1.png" height="300px">' + 
                 '<img class="img_detail" src="./img/타운4.png" height="300px">' +
                 '<img class="img_detail" src="./img/타운3.png" height="300px">' +
                 '<img class="img_detail" src="./img/타운5.png" width="300px">' +
                 '<img class="img_detail" src="./img/타운6.png" width="300px"></div>'
    },
    4: {
        title: '시티 — "미리아와 함께 머무는 시간"',
        content: '드디어 만난 후원자 미리아. 우여곡절 끝에 모리는 미리아,라이더, 다른 구성원들과 함께 평범하고 즐거운 일상을 경험합니다.' +
                ' 처음엔 낯설어하지만, 따뜻한 관심 속에서 모리는 새로운 가족을 발견하게 됩니다.',
        imgNote: '<div style="padding:10px"><img class="img_detail" src="./img/시티가는길4.png" width="200px">' + 
                 '<img class="img_detail" src="./img/저택.png" width="220px">' + 
                 '<img class="img_detail" src="./img/첫만남.png" height="280px">' + 
                 '<img class="img_detail" src="./img/저택2.png" width="320px">' + 
                 '<img class="img_detail" src="./img/저택3.png" width="250px"></div>'
    },
    5: {
        title: '심판자 — "진정한 가족이 무엇인가"',
        content: '심판자에게 진정한 보호자 자격이 있는지 판단받아야 했던 미리아.' + 
                 '"엄마를 찾는 여행"이 이제는 "진정한 가족이 무엇인가?"를 묻는 깊이 있는 이야기로 마무리됩니다.',
        imgNote: '<div style="padding:30px"><img class="img_detail" src="./img/심판자.jpg" width="220px">' + 
                 '<img class="img_detail" src="./img/심판자2.png" width="300px">' + 
                 '<img class="img_detail" src="./img/엄마1.png" width="250px">' + 
                 '<img class="img_detail" src="./img/집으로1.png" width="250px"></div>'
    },
    6: {
        title: '폐건물 — "전쟁 고아"',
        content: '내전으로 인해 전쟁 고아가 된 아이 모리. 야생 동물에 의해 길러졌지만 구조대에 의해 보호소로 옮겨지게 됩니다.',
        imgNote: '<div style="padding:30px 30px"><img class="img_detail" src="./img/폐건물1.png" width="300px">' + 
                 '<img class="img_detail" src="./img/폐건물3.png" width="300px">' + 
                 '<img class="img_detail" src="./img/폐건물2.png" width="300px">' + 
                 '<img class="img_detail" src="./img/폐건물4.png" width="300px"></div>'        
    }    
};

function showInfo(chapterId) {
    const data = chapterData[chapterId];
    document.getElementById('cardTitle').innerText = data.title;
    document.getElementById('cardContent').innerText = data.content;
    document.getElementById('cardImgNote').innerHTML = data.imgNote;    
    document.getElementById('infoCard').classList.add('active');
}

// 추천웹툰
 const webtoonData = {
      romance: [
        {
          title: "문제적 왕자님",
          desc: "로맨스의 설렘보다 관계의 균열과 감정의 밀도가 더 오래 남는 로맨스",
          image: "/img/문제적왕자님.jpg",
          link: "https://comic.naver.com/webtoon/list?titleId=800046"
        },
        {
          title: "당신의 라이언",
          desc: "따뜻한 그림체 속에 상처와 위로를 조심스럽게 담아낸 감성 로맨스",
          image: "/img/당신의라이언.jpg",
          link: "https://comic.naver.com/webtoon/list?titleId=841490"
        },
        {
          title: "유미의 세포들",
          desc: "연애와 일상의 감정을 ‘세포’라는 기발한 장치로 풀어낸 공감형 명작",
          image: "/img/유미의세포들.png",
          link: "https://comic.naver.com/webtoon/list?titleId=651673"
        }
      ],
      gag: [
        {
          title: "선천적 얼간이들",
          desc: "아무 생각 없이 웃다가도 작가의 생활 개그 감각에 감탄하게 되는 작품",
          image: "/img/얼간이들.jpg",
          link: "https://comic.naver.com/webtoon/list?titleId=478261"
        },
        {
          title: "마음의 소리",
          desc: "한국 웹툰식 병맛 개그의 기준점을 세운 전설적인 일상 개그툰",
          image: "/img/마음의소리.png",
          link: "https://comic.naver.com/webtoon/list?titleId=20853"
        },
        {
          title: "놓지마 정신줄",
          desc: "가족 개그와 황당한 상상력이 시원하게 터지는 가볍고 유쾌한 작품",
          image: "/img/놓지마정신줄.png",
          link: "https://comic.naver.com/webtoon/list?titleId=81482"
        }
      ],
      fantasy: [
        {
          title: "화산귀환",
          desc: "통쾌한 성장, 사이다 전개, 캐릭터 케미가 강하게 살아 있는 무협 웹툰",
          image: "/img/화산귀환.jpg",
          link:"https://comic.naver.com/webtoon/list?titleId=769209"
        },
        {
          title: "전지적 독자시점",
          desc: "세계관의 스케일과 메타적 설정이 독자를 끝까지 끌고 가는 판타지 서사",
          image: "/img/전지적독자시점.jpg",
          link:"https://comic.naver.com/webtoon/list?titleId=747269"
        },
        {
          title: "나혼자 레벨업",
          desc: "압도적인 성장 서사와 시원한 액션 연출로 ‘헌터물’의 쾌감을 극대화한 작품",
          image: "/img/나혼자레벨업.jpg",
          link: "https://page.kakao.com/content/50866481"
        }
      ],
      thriller: [
        {
          title: "미래의 골동품가게",
          desc: "한국적 오컬트와 미스터리 분위기가 진하게 살아 있는 독특한 작품",
          image: "/img/미래의골동품가게.png",
          link: "https://comic.naver.com/webtoon/list?titleId=742105"
        },
        {
          title: "기기괴괴2",
          desc: "짧은 에피소드 안에 찝찝함과 반전을 능숙하게 심어놓은 공포 옴니버스",
          image: "/img/기기괴괴.jpg",
          link: "https://comic.naver.com/webtoon/list?titleId=821851"
        },
        {
          title: "원주민 공포만화",
          desc: "투박한 듯 강렬한 연출로 원초적인 불쾌감과 공포를 건드리는 작품",
          image: "/img/원주민공포만화.jpg",
          link: "https://comic.naver.com/webtoon/list?titleId=698918"
        }
      ]
    };

    const buttons = document.querySelectorAll(".menu-btn");
    const gallery = document.querySelector("#gallery");
    function renderGallery(category){
        gallery.innerHTML = "";

        webtoonData[category].forEach((item) => {
            
            const card = document.createElement("div");
            card.className = "webtoon_card";
            card.innerHTML = `
                <a href="${item.link}" target="_blank"><div class="webtoon_img" style="background-image: url('${item.image}')"></div></a>
                <div class="webtoon_desc">
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                </div>`;

            gallery.appendChild(card);                
        });
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.getAttribute("category");
        renderGallery(category);
      });
    });

    renderGallery("romance");
