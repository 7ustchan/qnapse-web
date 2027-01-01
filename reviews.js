window.REVIEWS = [
  {
    id: 'tang-2019-recsys',
    published: true,
    title: 'A quantum-inspired classical algorithm for recommendation systems',
    ko: '추천 시스템을 위한 양자 영감 고전 알고리즘',
    writer: '이찬형',
    authors: 'Ewin Tang',
    venue: 'STOC 2019',
    url: 'https://arxiv.org/abs/1807.04271',
    pdf: 'https://arxiv.org/pdf/1807.04271',
    line: '양자 추천 알고리즘의 지수적 속도 우위가, 데이터를 같은 방식으로 저장한 고전 컴퓨터 앞에서 사라진다는 것을 보인 논문입니다.',
    summary: [
      '양자 추천 알고리즘은 기존 고전 알고리즘보다 지수적으로 빨라서, 양자 머신러닝의 대표적인 성공 사례로 꼽혔습니다.',
      String.raw`그 속도는 데이터를 이진 트리에 미리 담아 둔다는 가정에 기대고 있습니다. 같은 트리를 고전 컴퓨터에 주면 값이 큰 항목을 골라 뽑는 $\ell^2$-노름 샘플링을 할 수 있습니다.`,
      '이 샘플링만으로 같은 품질의 추천을 다항식 정도의 차이로 얻습니다. 그래서 이 문제에서는 양자의 지수적 우위가 성립하지 않습니다.'
    ],
    sections: [
      {
        h: '무엇을 푸는 문제인가',
        blocks: [
          {
            p: '사용자 $m$명과 상품 $n$개가 있습니다. 누가 무엇을 좋아하는지 일부만 알 때, 사용자 $i$가 좋아할 만한 상품 하나를 뽑는 것이 목표입니다.'
          },
          {
            p: '사람들의 취향이 몇 가지 유형으로 나뉜다고 보면, 선호 행렬은 랭크가 작은 행렬에 가깝습니다. 그러면 관측한 행렬 $A$를 저랭크로 근사했을 때 비어 있던 칸이 그럴듯한 값으로 채워집니다. 근사 행렬 $D$의 $i$번째 행에서 값이 큰 칸을 고르면 좋은 추천이 됩니다.'
          },
          {
            p: String.raw`기존 고전 알고리즘은 추천 하나에 $m,n$에 비례하는 시간이 필요했습니다. 2016년에 나온 Kerenidis와 Prakash의 양자 알고리즘은 이를 $\operatorname{poly}(k)\,\operatorname{polylog}(mn)$으로 줄였습니다. 여기서 $k$는 근사 행렬의 랭크입니다.`
          }
        ]
      },
      {
        h: '핵심 발견: 양자의 준비물이 고전에도 통한다',
        blocks: [
          {
            p: '양자 알고리즘은 벡터 $x$를 양자 상태로 빨리 만들어야 합니다. 이를 위해 제곱값을 잎에 두고 부모에 합을 적은 이진 트리를 사용합니다. Tang은 이 트리가 고전 컴퓨터에도 다음 분포로 번호를 뽑는 능력을 준다는 점에 주목했습니다.'
          },
          {
            math: String.raw`\mathcal D_x(i)=\frac{x_i^2}{\lVert x\rVert^2}`
          },
          {
            p: String.raw`이것은 양자 상태 $|x\rangle$를 측정했을 때 나오는 분포와 똑같습니다.`
          },
          {
            fig: 'tree',
            cap: String.raw`$x=(1,-2,2,4)$를 담은 트리. 위에서부터 값에 비례하는 확률로 내려가면, 네 번째 성분은 $\frac{20}{25}\times\frac{16}{20}=0.64$의 확률로 뽑힙니다. 높이가 $\log n$이라 $O(\log n)$ 시간이 걸립니다.`
          },
          {
            table: {
              head: [
                '양자 알고리즘',
                '고전 알고리즘'
              ],
              rows: [
                [
                  String.raw`상태 $|x\rangle$를 준비한다`,
                  String.raw`$\mathcal D_x$에서 샘플링한다`
                ],
                [
                  '중첩으로 큰 데이터를 표현한다',
                  '확률분포와 부분 표본으로 표현한다'
                ],
                [
                  '위상 추정으로 특이값을 구한다',
                  '행과 열을 뽑아 만든 작은 행렬을 SVD한다'
                ],
                [
                  '저랭크 공간에 사영한 뒤 측정한다',
                  '내적을 추정한 뒤 거절 샘플링을 한다'
                ]
              ]
            }
          }
        ]
      },
      {
        h: '알고리즘',
        blocks: [
          {
            steps: [
              [
                '행과 열을 뽑아 작은 행렬을 만든다',
                String.raw`노름이 큰 행을 자주 뽑는 방식으로 $A$에서 행 $q$개를 고르고, 그 행들에서 열 $q$개를 골라 $q\times q$ 행렬 $W$를 만듭니다.`
              ],
              [
                '작은 행렬만 분해한다',
                String.raw`$W$의 특이값 중 문턱 $\sigma$보다 큰 것만 남겨 $\hat U,\hat\Sigma$를 얻습니다. 뽑은 행을 정규화해 모은 행렬을 $S$라 하면, $\hat V=S^T\hat U\hat\Sigma^{-1}$이 $A$의 주요 취향 방향을 근사합니다. $\hat V$를 실제로 계산해 적지는 않습니다.`
              ],
              [
                '사용자와 표본 행의 내적을 추정한다',
                String.raw`$\mathcal D_{A_i}$에서 번호를 뽑아 비율을 평균 내면 $A_iS^T$를 어림할 수 있습니다. 필요한 표본 수는 벡터 길이 $n$과 무관합니다.`
              ],
              [
                '섞은 결과에서 상품 하나를 뽑는다',
                String.raw`추정값에 작은 행렬 $\hat U\hat\Sigma^{-2}\hat U^T$를 곱해 가중치를 얻고, 그 가중치로 $S$의 행을 섞은 벡터에서 거절 샘플링으로 상품을 뽑습니다.`
              ]
            ]
          },
          {
            p: '네 단계는 근사 행렬 $D$의 $i$번째 행을 다음과 같이 나누어 계산하는 것과 같습니다. 길이가 $n$인 벡터를 통째로 적는 단계가 없다는 점이 핵심입니다.'
          },
          {
            math: String.raw`D_i=(A_iS^T)\,(\hat U\hat\Sigma^{-2}\hat U^T)\,S`
          }
        ]
      },
      {
        h: '결과',
        blocks: [
          {
            p: String.raw`출력 분포는 목표 분포와 총변동거리로 $\varepsilon$만큼 가깝습니다. 자료구조에서 생기는 로그 인자를 빼면, 실행 시간은 $m,n$과 무관합니다.`
          },
          {
            math: String.raw`O\!\left(\operatorname{poly}\!\left(\frac{\lVert A\rVert_F}{\sigma},\frac1\varepsilon,\frac1\eta,\frac{\lVert A_i\rVert}{\lVert D_i\rVert}\right)\right)`
          },
          {
            table: {
              head: [
                '',
                '기존 고전',
                '양자',
                '이 논문'
              ],
              rows: [
                [
                  '$m,n$에 대한 시간',
                  '선형',
                  String.raw`$\operatorname{polylog}(mn)$`,
                  String.raw`$\operatorname{polylog}(mn)$`
                ],
                [
                  String.raw`$\varepsilon$에 대한 시간`,
                  '비교 대상 아님',
                  '로그',
                  '다항식'
                ],
                [
                  '데이터 저장 방식',
                  '제한 없음',
                  '이진 트리',
                  '이진 트리'
                ],
                [
                  '추천 품질',
                  '비교 대상 아님',
                  '기준',
                  '상수배 안에서 같음'
                ]
              ]
            }
          },
          {
            p: String.raw`저자는 여기서 비교의 원칙을 하나 제안합니다. 양자 머신러닝 알고리즘이 상태 준비를 가정한다면, 비교하는 고전 알고리즘에는 $\ell^2$-노름 샘플링을 허락해야 공정하다는 것입니다.`
          }
        ]
      },
      {
        h: '한계',
        blocks: [
          {
            list: [
              String.raw`<strong>지수가 큽니다.</strong> 시간 복잡도에 $\lVert A\rVert_F^{24}/(\sigma^{24}\varepsilon^{12}\eta^6)$이 들어 있습니다. $\lVert A\rVert_F^2/\sigma^2=10$, $\varepsilon=0.1$, $\eta=0.2$만 넣어도 뽑을 행의 수 $q$가 상수를 빼고 약 25억입니다.`,
              '<strong>데이터가 많아야 합니다.</strong> 선호 행렬의 일정한 비율을 이미 안다고 가정합니다. 저자도 이 가정이 비실용적이며 행렬 완성보다 불리하다고 적었습니다.',
              '<strong>저랭크여야 합니다.</strong> 이 결과가 모든 양자 머신러닝 알고리즘의 우위를 부정하는 것은 아닙니다.',
              '<strong>일부 사용자는 빠집니다.</strong> 품질 보장은 선호 개수가 평균에서 크게 벗어나지 않는 사용자 중 상수 비율에 대해서만 성립합니다.'
            ]
          }
        ]
      },
      {
        h: '이어지는 연구',
        blocks: [
          {
            p: '이처럼 양자 알고리즘에 맞먹는 고전 알고리즘을 찾는 일을 역양자화(dequantization)라고 부릅니다. Chia 등은 이 논문의 방법을 일반화해 주성분 분석, 서포트 벡터 머신, 저랭크 회귀 등에도 적용했습니다.'
          },
          {
            p: 'Shin, Teo, Jeong은 다른 방향에서 같은 질문을 다룹니다. 변분 양자 머신러닝 모델을 텐서 네트워크로 표현하고, 언제 고전 모델로 효율적으로 대체할 수 있는지 분석합니다. Tang이 샘플링으로 출력 분포를 따라잡았다면, 이쪽은 모델이 표현하는 함수를 봅니다.'
          }
        ]
      },
      {
        h: '세미나에서 이야기할 질문',
        blocks: [
          {
            list: [
              String.raw`저자는 지수 24, 12, 6을 줄일 수 있을 것이라고 봤습니다. 가장 큰 비용은 어느 단계에서 생길까?`,
              '사용자마다 선호 개수가 크게 다른 실제 데이터에서도 이 방법이 잘 작동할까?',
              '고전 알고리즘에 같은 샘플링 권한을 줘도 남는 양자 머신러닝의 이점은 무엇일까?'
            ]
          }
        ]
      }
    ],
    refs: [
      '[1] E. Tang, “A quantum-inspired classical algorithm for recommendation systems,” STOC 2019. <a href="https://arxiv.org/abs/1807.04271" target="_blank" rel="noopener noreferrer">arXiv:1807.04271</a>',
      '[2] I. Kerenidis, A. Prakash, “Quantum recommendation systems,” ITCS 2017. <a href="https://arxiv.org/abs/1603.08675" target="_blank" rel="noopener noreferrer">arXiv:1603.08675</a>',
      '[3] N.-H. Chia et al., “Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning,” J. ACM 69(5), 2022. <a href="https://arxiv.org/abs/1910.06151" target="_blank" rel="noopener noreferrer">arXiv:1910.06151</a>',
      '[4] S. Shin, Y. S. Teo, H. Jeong, “Dequantizing quantum machine learning models using tensor networks,” Phys. Rev. Research 6, 023218, 2024. <a href="https://arxiv.org/abs/2307.06937" target="_blank" rel="noopener noreferrer">arXiv:2307.06937</a>'
    ]
  },
  {
    id: 'nisq-2018',
    published: true,
    title: 'Quantum Computing in the NISQ era and beyond',
    ko: 'NISQ 시대와 그 이후의 양자컴퓨팅',
    writer: '이찬형',
    authors: 'John Preskill',
    venue: 'Quantum 2, 79 (2018)',
    url: 'https://doi.org/10.22331/q-2018-08-06-79',
    pdf: 'https://arxiv.org/pdf/1801.00862',
    line: '오류정정이 없는 50~수백 큐비트 양자컴퓨터로 무엇을 할 수 있고, 무엇은 아직 할 수 없는지 정리한 글입니다.',
    summary: [
      '50~수백 큐비트의 잡음 있는 양자컴퓨터(NISQ)는 고전 컴퓨터가 못 하는 일을 할 가능성이 있습니다.',
      '다만 오류정정이 없어 잡음이 회로 크기를 제한하며, 당장 세상을 바꿀 완성품은 아닙니다.',
      'NISQ는 오류정정된 양자컴퓨터로 가는 디딤돌이라는 것이 이 글의 주장입니다.'
    ],
    sections: [
      {
        h: 'NISQ가 뜻하는 것',
        blocks: [
          { p: 'NISQ는 Noisy Intermediate-Scale Quantum의 약자입니다. 저자가 2017년 12월 기조강연을 위해 만든 말이고, 이 논문은 그 강연을 바탕으로 합니다.' },
          {
            list: [
              '<strong>중간 규모:</strong> 큐비트 50개에서 수백 개. 50개 안팎이면 슈퍼컴퓨터로 무차별 시뮬레이션을 하기 어려워집니다.',
              '<strong>잡음:</strong> 큐비트 제어가 불완전하고, 오류정정으로 보호되지 않습니다.',
              '오류정정을 쓰지 않는 이유는 비용입니다. 보호된 큐비트 하나를 만드는 데 물리 큐비트가 아주 많이 필요합니다.'
            ]
          }
        ]
      },
      {
        h: '약 1,000게이트라는 어림은 어디서 나왔나',
        blocks: [
          { p: '논문이 나온 2018년에는 가장 좋은 장치도 2큐비트 게이트의 오류율이 0.1%보다 높았습니다. 게이트마다 0.1%씩 틀린다면 1,000번 연산하는 동안 한 번도 틀리지 않을 확률은 약 37%입니다. 그보다 훨씬 긴 회로에서는 신호가 잡음에 묻힙니다.' },
          {
            fig: 'ceiling',
            cap: '게이트 오류율별로 오류가 한 번도 없을 확률. (1 − 오류율)을 게이트 수만큼 거듭 곱해 직접 계산한 그림이며 논문에는 없습니다.'
          },
          { p: '큐비트 수만으로 장치를 비교할 수 없는 이유도 여기에 있습니다. 저자는 게이트 오류율, 게이트 속도, 측정 오류, 큐비트 사이의 연결성을 함께 보아야 한다고 말합니다.' },
          { p: '다만 모든 오류가 똑같이 치명적이지는 않습니다. 잡음에 강한 회로를 설계하면 한계를 넓힐 수 있습니다. 대신 그런 회로는 고전 컴퓨터로 흉내 내기도 쉬워질 수 있습니다.' }
        ]
      },
      {
        h: '어디에 쓸 수 있을까',
        blocks: [
          { p: '저자가 2018년에 내린 평가를 분야별로 정리했습니다.' },
          {
            table: {
              head: ['분야', '기대와 걸림돌', 'NISQ 전망'],
              rows: [
                ['양자 동역학', '고전 컴퓨터가 특히 약한 문제입니다. 결과를 검증하기 어렵다는 과제가 있습니다.', '특히 유망'],
                ['최적화 (QAOA, VQE)', '더 좋은 근사해를 기대합니다. 상대는 수십 년 다듬어진 고전 알고리즘입니다.', '해 봐야 안다'],
                ['양자 어닐링', '2,000큐비트 장치가 있지만, 최고의 고전 방법보다 빠르다는 설득력 있는 증거는 없었습니다.', '실험이 더 필요'],
                ['양자 딥러닝', '고전 데이터는 넣고 꺼내는 과정이 병목입니다. 양자 데이터를 배우는 쪽이 자연스럽습니다.', '해 봐야 안다'],
                ['행렬 역변환 (HHL)', '지수적으로 빠르지만 행렬 조건과 데이터 적재 비용이 따릅니다.', '어려울 듯'],
                ['준정부호 계획법', '지수적 속도향상은 특정 열적 상태를 효율적으로 준비할 수 있을 때만 가능합니다.', '가능성 있음'],
                ['분자와 신소재 계산', '신약과 촉매 설계에 큰 영향을 줄 수 있지만 정확한 계산은 비용이 큽니다.', '오류정정이 필요할 듯']
              ]
            }
          }
        ]
      },
      {
        h: '추천 시스템이 남긴 교훈',
        blocks: [
          { p: '논문 본문은 양자 추천 시스템을 지수적 속도향상의 사례로 소개합니다. 그런데 투고 뒤에 Ewin Tang이 같은 급의 실행 시간을 가진 고전 알고리즘을 찾아냈고, 저자는 지수적 이점이 사라졌다는 각주를 추가했습니다.' },
          { p: '알려진 고전 방법보다 빠르다는 것과 고전 컴퓨터로는 불가능하다는 것은 다릅니다. 양자 머신러닝 논문에서 속도향상 주장을 읽을 때 가장 먼저 확인할 부분입니다.' }
        ]
      },
      {
        h: '한계',
        blocks: [
          {
            list: [
              '<strong>전망을 다룬 글입니다.</strong> 강연을 바탕으로 한 개관이라 새 정리나 실험 결과를 내놓는 논문은 아닙니다.',
              '<strong>2018년 기준입니다.</strong> 분야별 평가와 장치 수치는 당시 상황입니다.',
              '<strong>1,000게이트는 거친 어림입니다.</strong> 저자도 너무 단순한 계산일 수 있다고 덧붙였습니다.'
            ]
          }
        ]
      },
      {
        h: '이어지는 연구',
        blocks: [
          { p: '2025년까지 공개된 자료를 기준으로 정리했습니다.' },
          {
            list: [
              '<strong>오류정정:</strong> 2024년 구글은 Willow 칩에서 표면 부호를 3×3, 5×5, 7×7로 키울 때마다 논리 오류율이 약 절반으로 줄었다고 발표했습니다. [2, 3]',
              '<strong>게이트 오류율:</strong> 2025년 구글이 밝힌 Willow의 얽힘 게이트 충실도는 99.88%입니다. 오류율로는 약 0.12%입니다. [4]',
              '<strong>상업적 응용:</strong> 2025년 저자는 상업적 가치와 양자 이점이 함께 입증된 NISQ 응용은 아직 없다고 평가했습니다. 다음 목표로는 약 100만 번의 연산을 실행하는 기계를 제시했습니다. [3]'
            ]
          }
        ]
      },
      {
        h: '세미나에서 이야기할 질문',
        blocks: [
          {
            list: [
              '잡음에 강하면서 고전 시뮬레이션은 어려운 회로를 어떻게 찾을 수 있을까?',
              '양자 머신러닝에 어울리는 양자 데이터에는 무엇이 있을까?',
              '양자 이점을 주장하려면 어떤 고전 알고리즘과 비교해야 할까?'
            ]
          }
        ]
      }
    ],
    refs: [
      '[1] J. Preskill, Quantum Computing in the NISQ era and beyond, Quantum 2, 79 (2018). <a href="https://doi.org/10.22331/q-2018-08-06-79" target="_blank" rel="noopener noreferrer">doi.org/10.22331/q-2018-08-06-79</a> (CC BY 4.0)',
      '[2] Google, Meet Willow (2024). <a href="https://blog.google/technology/research/google-willow-quantum-chip/" target="_blank" rel="noopener noreferrer">blog.google</a>',
      '[3] J. Preskill, Beyond NISQ: The Megaquop Machine (2025). <a href="https://arxiv.org/abs/2502.17368" target="_blank" rel="noopener noreferrer">arXiv:2502.17368</a>',
      '[4] Google, Our quantum hardware: the engine for verifiable quantum advantage (2025). <a href="https://blog.google/technology/research/quantum-hardware-verifiable-advantage/" target="_blank" rel="noopener noreferrer">blog.google</a>'
    ]
  }
];