import { create } from 'zustand'

export const useUiStore = create((set) => ({
  loginDropdownOpen: false,
  mobileMenuOpen: false,

  toggleLoginDropdown: () =>
    set((state) => ({
      loginDropdownOpen: !state.loginDropdownOpen,
      mobileMenuOpen: false,
    })),

  toggleMobileMenu: () =>
    set((state) => ({
      mobileMenuOpen: !state.mobileMenuOpen,
      loginDropdownOpen: false,
    })),

  closeAll: () =>
    set({
      loginDropdownOpen: false,
      mobileMenuOpen: false,
    }),
}))
