import { useState, useMemo } from 'react'
import Button from '../components/Button'
import StudyList from '../components/StudyList'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import useItems from '../hooks/useItems'

export default function ItemList() {
  const { items, loading, error, refetch } = useItems()
  const [filter, setFilter] = useState('전체')

  const filteredItems = useMemo(() => {
    if (filter === '전체') return items

    return items.filter((item) => item.status === filter)
  }, [items, filter])

  return (
    <section className="list-page">
      <div className="page-heading">
        <div>
          <h1>학습 목록</h1>
          <p>등록한 학습 계획을 확인하고 관리하세요.</p>
        </div>

        <Button to="/items/new" variant="primary">
          + 새 학습 등록
        </Button>
      </div>

      {loading ? (
        <Loading message="학습 목록을 불러오는 중입니다." />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <>
          <div className="filter-bar">
            <label htmlFor="status-filter">진행 상태</label>

            <select
              id="status-filter"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="전체">전체</option>
              <option value="예정">예정</option>
              <option value="진행 중">진행 중</option>
              <option value="완료">완료</option>
            </select>

            <p>총 {filteredItems.length}개</p>
          </div>

          {items.length === 0 ? (
            <EmptyState
              title="등록된 학습 정보가 없습니다."
              message="새로운 학습 계획을 등록해 보세요."
              actionLabel="+ 새 학습 등록"
              actionTo="/items/new"
            />
          ) : filteredItems.length === 0 ? (
            <EmptyState
              title="해당 상태의 학습 정보가 없습니다."
              message="다른 진행 상태를 선택해 보세요."
              actionLabel="전체 보기"
              onAction={() => setFilter('전체')}
            />
          ) : (
            <StudyList items={filteredItems} />
          )}
        </>
      )}
    </section>
  )
}