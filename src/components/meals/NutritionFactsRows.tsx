import { useTranslation } from 'react-i18next'
import type { LipidTotals, MacroTotals } from '../../data/types'
import type { FatBreakdown } from '../../data/lipidAnalysis'
import FatSection from './FatSection'

const round = (n: number) => Math.round(n * 10) / 10

interface Props {
  totals: MacroTotals
  lipids: LipidTotals
  fatBreakdown: FatBreakdown
  /** Total weight of the food, in grams — the "serving size". Hidden when none was logged. */
  grams: number
}

/** The body of a "Nutrition Facts" label — calories, then fat (with its quality breakdown),
 * carbs, fiber and protein — shared by the meal card and the selected-items label. */
export default function NutritionFactsRows({ totals, lipids, fatBreakdown, grams }: Props) {
  const { t } = useTranslation()

  return (
    <>
      {grams > 0 && (
        <div className='nutrition-label-row nutrition-label-serving'>
          <span>{t('meals.nutritionLabel.servingSize')}</span>
          <span>{round(grams)} g</span>
        </div>
      )}
      <div className='nutrition-label-rule nutrition-label-rule--thick' />
      <div className='nutrition-label-calories'>
        <span>{t('common.macros.calories')}</span>
        <strong>{Math.round(totals.calories)}</strong>
      </div>
      <div className='nutrition-label-rule' />

      <div className='nutrition-label-row nutrition-label-row--bold'>
        <span>{t('common.macros.fat')}</span>
        <span>{round(totals.fat)} g</span>
      </div>
      <FatSection lipids={lipids} breakdown={fatBreakdown} />

      <div className='nutrition-label-rule' />
      <div className='nutrition-label-row nutrition-label-row--bold'>
        <span>{t('common.macros.carbs')}</span>
        <span>{round(totals.carbs)} g</span>
      </div>

      <div className='nutrition-label-rule' />
      <div className='nutrition-label-row nutrition-label-row--bold'>
        <span>{t('common.macros.fiber')}</span>
        <span>{round(totals.fiber)} g</span>
      </div>

      <div className='nutrition-label-rule' />
      <div className='nutrition-label-row nutrition-label-row--bold'>
        <span>{t('common.macros.protein')}</span>
        <span>{round(totals.protein)} g</span>
      </div>
      <div className='nutrition-label-rule nutrition-label-rule--thick' />
    </>
  )
}
