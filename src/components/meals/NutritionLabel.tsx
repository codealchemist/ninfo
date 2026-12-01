import { forwardRef, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, Copy, Image as ImageIcon, TriangleAlert } from 'lucide-react'
import type { Meal } from '../../data/types'
import type { FeedingWindow } from '../../data/mtorc1'
import { analyzeFat } from '../../data/lipidAnalysis'
import { analyzeGlycemicRisk } from '../../data/glycemicRisk'
import { buildWarningStamps } from '../../data/warningStamps'
import {
  formatMealDateLabel,
  formatNutritionLabelAsText,
  totalGrams
} from '../../data/mealText'
import { copyElementAsImage, copyTextToClipboard } from '../../utils/clipboard'
import NutritionFactsRows from './NutritionFactsRows'
import Mtorc1Badge from './Mtorc1Badge'
import AiButton from '../ai/AiButton'
import { mealTarget } from '../../webmcp/targets'

interface Props {
  meal: Meal
  mtorc1Window: FeedingWindow | null
  onShowWarnings: () => void
  onShowMtorc1: () => void
  onShowAi: () => void
  aiActive: boolean
}

type CopyState = 'idle' | 'copied' | 'failed'

/** Renders a meal's aggregate macros as a classic "Nutrition Facts" style label. */
const NutritionLabel = forwardRef<HTMLDivElement, Props>(
  function NutritionLabel({ meal, mtorc1Window, onShowWarnings, onShowMtorc1, onShowAi, aiActive }, ref) {
    const { t } = useTranslation()
    const { totals, lipids } = meal
    const fatBreakdown = analyzeFat(lipids, totals.fat)
    const glycemicRisk = analyzeGlycemicRisk(totals)
    const warnings = buildWarningStamps(fatBreakdown, glycemicRisk, t, 'meals')
    // Scoped narrower than `ref` — captures just the label content for the image export,
    // excluding the copy/maximize action buttons below it.
    const contentRef = useRef<HTMLDivElement>(null)
    const [textCopyState, setTextCopyState] = useState<CopyState>('idle')
    const [imageCopyState, setImageCopyState] = useState<CopyState>('idle')

    const flash = (setState: (s: CopyState) => void, ok: boolean) => {
      setState(ok ? 'copied' : 'failed')
      setTimeout(() => setState('idle'), 1500)
    }

    const handleCopyText = async (e: React.MouseEvent) => {
      e.stopPropagation()
      const ok = await copyTextToClipboard(
        formatNutritionLabelAsText(meal, fatBreakdown)
      )
      flash(setTextCopyState, ok)
    }

    const handleCopyImage = async (e: React.MouseEvent) => {
      e.stopPropagation()
      if (!contentRef.current) return
      const ok = await copyElementAsImage(contentRef.current)
      flash(setImageCopyState, ok)
    }

    return (
      <div className='nutrition-label' ref={ref}>
        <div className='nutrition-label-content' ref={contentRef}>
          <div className='nutrition-label-header'>
            <div className='nutrition-label-heading'>
              <div className='nutrition-label-title'>{t('meals.nutritionLabel.title')}</div>
              <div className='nutrition-label-subtitle'>
                {formatMealDateLabel(meal.date)} · {meal.time}
              </div>
            </div>
            <div className='nutrition-label-header-buttons'>
              <AiButton target={mealTarget(meal)} active={aiActive} onClick={onShowAi} />
              {mtorc1Window && mtorc1Window.status !== 'none' && (
                <button
                  className='mtorc1-button'
                  onClick={(e) => {
                    e.stopPropagation()
                    onShowMtorc1()
                  }}
                  aria-label={t(`meals.mtorc1.status.${mtorc1Window.status}`)}
                  title={t(`meals.mtorc1.status.${mtorc1Window.status}`)}
                >
                  <Mtorc1Badge window={mtorc1Window} />
                </button>
              )}
              <button
                className="icon-button icon-button--ghost warnings-button"
                onClick={(e) => {
                  e.stopPropagation()
                  onShowWarnings()
                }}
                disabled={warnings.length === 0}
                aria-label={t('meals.warningsButtonAria')}
                title={t('meals.warningsButtonAria')}
              >
                <TriangleAlert size={16} />
              </button>
            </div>
          </div>
          <NutritionFactsRows totals={totals} lipids={lipids} fatBreakdown={fatBreakdown} grams={totalGrams(meal.items)} />
        </div>

        <div className='nutrition-label-actions'>
          <button
            className='icon-button icon-button--ghost'
            onClick={handleCopyText}
            aria-label={t('meals.nutritionLabel.copyTextAria')}
            title={t('meals.nutritionLabel.copyTextTitle')}
          >
            {textCopyState === 'copied' ? (
              <Check size={13} />
            ) : (
              <Copy size={13} />
            )}
          </button>
          <button
            className='icon-button icon-button--ghost'
            onClick={handleCopyImage}
            aria-label={t('meals.nutritionLabel.copyImageAria')}
            title={t('meals.nutritionLabel.copyImageTitle')}
          >
            {imageCopyState === 'copied' ? (
              <Check size={13} />
            ) : (
              <ImageIcon size={13} />
            )}
          </button>
          <span className='nutrition-label-hint'>{t('meals.nutritionLabel.detailsHint')}</span>
        </div>
      </div>
    )
  }
)

export default NutritionLabel
