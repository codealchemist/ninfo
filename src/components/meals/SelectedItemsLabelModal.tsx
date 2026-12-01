import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, Copy, Image as ImageIcon } from 'lucide-react'
import type { MealItem } from '../../data/types'
import { groupIntoMeals } from '../../data/aggregate/dailyTotals'
import { analyzeFat } from '../../data/lipidAnalysis'
import { formatItemName, formatMealDateLabel, formatNutritionLabelAsText, totalGrams } from '../../data/mealText'
import { copyElementAsImage, copyTextToClipboard } from '../../utils/clipboard'
import Modal from '../common/Modal'
import NutritionFactsRows from './NutritionFactsRows'

interface Props {
  /** Items from a single meal — the label shows their combined nutrition. */
  items: MealItem[]
  onClose: () => void
}

type CopyState = 'idle' | 'copied' | 'failed'

/** A "Nutrition Facts" label for the rows selected in a meal's food details table — one food
 * item, or the sum of several — with the same copy-as-text and copy-as-image actions as the
 * meal card's own label. */
export default function SelectedItemsLabelModal({ items, onClose }: Props) {
  const { t } = useTranslation()
  // Reuses the meal grouping so the totals and lipids add up exactly like the card's.
  const selection = useMemo(() => groupIntoMeals(items)[0], [items])
  const fatBreakdown = analyzeFat(selection.lipids, selection.totals.fat)
  const contentRef = useRef<HTMLDivElement>(null)
  const [textCopyState, setTextCopyState] = useState<CopyState>('idle')
  const [imageCopyState, setImageCopyState] = useState<CopyState>('idle')

  const single = items.length === 1
  const when = `${formatMealDateLabel(selection.date)} · ${selection.time}`

  const flash = (setState: (s: CopyState) => void, ok: boolean) => {
    setState(ok ? 'copied' : 'failed')
    setTimeout(() => setState('idle'), 1500)
  }

  const handleCopyText = async () => {
    const ok = await copyTextToClipboard(formatNutritionLabelAsText(selection, fatBreakdown, { subset: true }))
    flash(setTextCopyState, ok)
  }

  const handleCopyImage = async () => {
    if (!contentRef.current) return
    flash(setImageCopyState, await copyElementAsImage(contentRef.current))
  }

  return (
    <Modal onClose={onClose} className='selected-items-label-modal'>
      <div className='nutrition-label'>
        <div className='nutrition-label-content' ref={contentRef}>
          <div className='nutrition-label-title'>
            {single ? formatItemName(items[0]) : t('meals.nutritionLabel.title')}
          </div>
          <div className='nutrition-label-subtitle'>
            {single ? `${t('meals.nutritionLabel.title')} · ${when}` : when}
          </div>
          {!single && (
            <ul className='selected-items-label-list'>
              {items.map((item) => (
                <li key={item.id}>{formatItemName(item)}</li>
              ))}
            </ul>
          )}
          <NutritionFactsRows
            totals={selection.totals}
            lipids={selection.lipids}
            fatBreakdown={fatBreakdown}
            grams={totalGrams(items)}
          />
        </div>

        <div className='nutrition-label-actions'>
          <button
            className='icon-button icon-button--ghost'
            onClick={handleCopyText}
            aria-label={t('meals.nutritionLabel.copyTextAria')}
            title={t('meals.nutritionLabel.copyTextTitle')}
          >
            {textCopyState === 'copied' ? <Check size={13} /> : <Copy size={13} />}
          </button>
          <button
            className='icon-button icon-button--ghost'
            onClick={handleCopyImage}
            aria-label={t('meals.nutritionLabel.copyImageAria')}
            title={t('meals.nutritionLabel.copyImageTitle')}
          >
            {imageCopyState === 'copied' ? <Check size={13} /> : <ImageIcon size={13} />}
          </button>
        </div>
      </div>
    </Modal>
  )
}
