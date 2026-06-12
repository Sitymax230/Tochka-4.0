import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const category = searchParams.get('category') || ''
    const search = searchParams.get('search') || ''

    const skip = (page - 1) * limit

    const where: Record<string, unknown> = {}
    if (category) {
      where.category = category
    }
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ]
    }

    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { seller: true },
      }),
      db.product.count({ where }),
    ])

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Products GET error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении товаров' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, price, pricePoints, sellerId, images, category, inStock } = body as {
      title: string
      description: string
      price: number
      pricePoints?: number
      sellerId: string
      images?: string[]
      category: string
      inStock?: boolean
    }

    if (!title || !sellerId || !category || price === undefined) {
      return NextResponse.json(
        { error: 'Название, цена, категория и ID продавца обязательны' },
        { status: 400 }
      )
    }

    const product = await db.product.create({
      data: {
        title,
        description: description || '',
        price,
        pricePoints: pricePoints || 0,
        sellerId,
        images: images ? JSON.stringify(images) : '',
        category,
        inStock: inStock !== undefined ? inStock : true,
      },
      include: { seller: true },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Products POST error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании товара' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, title, description, price, pricePoints, images, category, rating, reviewsCount, inStock } = body as {
      id: string
      title?: string
      description?: string
      price?: number
      pricePoints?: number
      images?: string[]
      category?: string
      rating?: number
      reviewsCount?: number
      inStock?: boolean
    }

    if (!id) {
      return NextResponse.json(
        { error: 'ID товара обязательно' },
        { status: 400 }
      )
    }

    const product = await db.product.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(price !== undefined && { price }),
        ...(pricePoints !== undefined && { pricePoints }),
        ...(images !== undefined && { images: JSON.stringify(images) }),
        ...(category !== undefined && { category }),
        ...(rating !== undefined && { rating }),
        ...(reviewsCount !== undefined && { reviewsCount }),
        ...(inStock !== undefined && { inStock }),
      },
      include: { seller: true },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Products PUT error:', error)
    return NextResponse.json(
      { error: 'Ошибка при обновлении товара' },
      { status: 500 }
    )
  }
}
