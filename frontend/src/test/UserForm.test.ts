import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import UserForm from '@/components/UserForm.vue'
import { useUsersStore } from '@/stores/users'

// Mock the store
vi.mock('@/stores/users')

describe('UserForm', () => {
  let wrapper: any
  let mockCreateUser: any

  beforeEach(() => {
    setActivePinia(createPinia())

    mockCreateUser = vi.fn()
    vi.mocked(useUsersStore).mockReturnValue({
      createUser: mockCreateUser
    } as any)

    wrapper = mount(UserForm, {
      global: {
        plugins: [createPinia()]
      }
    })
  })

  it('renders form fields correctly', () => {
    expect(wrapper.find('input[name="name"]').exists()).toBe(true)
    expect(wrapper.find('input[name="email"]').exists()).toBe(true)
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
  })

  it('validates required fields', async () => {
    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    expect(wrapper.find('.text-red-600').text()).toContain('Name is required')
    expect(mockCreateUser).not.toHaveBeenCalled()
  })

  it('validates email format', async () => {
    await wrapper.find('input[name="name"]').setValue('John Doe')
    await wrapper.find('input[name="email"]').setValue('invalid-email')

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    expect(wrapper.find('.text-red-600').text()).toContain('Please enter a valid email address')
    expect(mockCreateUser).not.toHaveBeenCalled()
  })

  it('calls createUser with correct data on valid form submission', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    }

    mockCreateUser.mockResolvedValue({ id: 1, ...userData })

    await wrapper.find('input[name="name"]').setValue(userData.name)
    await wrapper.find('input[name="email"]').setValue(userData.email)

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    expect(mockCreateUser).toHaveBeenCalledWith(userData)
  })

  it('clears form fields after successful submission', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    }

    mockCreateUser.mockResolvedValue({ id: 1, ...userData })

    await wrapper.find('input[name="name"]').setValue(userData.name)
    await wrapper.find('input[name="email"]').setValue(userData.email)

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    await wrapper.vm.$nextTick()

    expect(wrapper.find('input[name="name"]').element.value).toBe('')
    expect(wrapper.find('input[name="email"]').element.value).toBe('')
  })

  it('shows success message after successful submission', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    }

    mockCreateUser.mockResolvedValue({ id: 1, ...userData })

    await wrapper.find('input[name="name"]').setValue(userData.name)
    await wrapper.find('input[name="email"]').setValue(userData.email)

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    await wrapper.vm.$nextTick()

    expect(wrapper.find('.bg-green-50').text()).toContain('User created successfully!')
  })

  it('handles 409 email conflict error', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    }

    const error = {
      response: {
        status: 409,
        data: { detail: 'Email already registered' }
      }
    }

    mockCreateUser.mockRejectedValue(error)

    await wrapper.find('input[name="name"]').setValue(userData.name)
    await wrapper.find('input[name="email"]').setValue(userData.email)

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    await wrapper.vm.$nextTick()

    expect(wrapper.find('.text-red-600').text()).toContain('Email already exists')
  })

  it('handles generic API errors', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    }

    const error = {
      response: {
        data: { detail: 'Server error' }
      }
    }

    mockCreateUser.mockRejectedValue(error)

    await wrapper.find('input[name="name"]').setValue(userData.name)
    await wrapper.find('input[name="email"]').setValue(userData.email)

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    await wrapper.vm.$nextTick()

    expect(wrapper.find('.text-red-600').text()).toContain('Server error')
  })

  it('shows loading state during submission', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    }

    // Mock a delayed response
    mockCreateUser.mockImplementation(() => new Promise((resolve) => setTimeout(resolve, 100)))

    await wrapper.find('input[name="name"]').setValue(userData.name)
    await wrapper.find('input[name="email"]').setValue(userData.email)

    const form = wrapper.find('form')
    await form.trigger('submit.prevent')

    expect(wrapper.find('button[type="submit"]').text()).toContain('Adding...')
    expect(wrapper.find('button[type="submit"]').attributes('disabled')).toBeDefined()
  })
})
