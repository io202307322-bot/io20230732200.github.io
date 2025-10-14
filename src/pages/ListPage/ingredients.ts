
export const ingredients=[
        {
          "text": "山楂",
          "partUsed": "成熟果实",
          "processingTechnic": "切片晒干/炒制",
          "pickingSeason": "秋季",
          "yearOfPlacement": "1-2年"
        },
        {
          "text": "紫苏",
          "partUsed": "成熟种子",
          "processingTechnic": "晒干/微炒",
          "pickingSeason": "秋季",
          "yearOfPlacement": "2-3年"
        },
        {
          "text": "橘皮",
          "partUsed": "干燥叶",
          "processingTechnic": "阴干/煅炭",
          "pickingSeason": "夏季",
          "yearOfPlacement": "1年"
        },
        {
          "text": "决明子",
          "partUsed": "干燥叶",
          "processingTechnic": "阴干/煅炭",
          "pickingSeason": "夏季",
          "yearOfPlacement": "1年"
        }
      ]

export interface Ingredient {
  text: string,
  partUsed: string,
  processingTechnic: string,
  pickingSeason: string,
  yearOfPlacement: string
}