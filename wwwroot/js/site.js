// ============================================
// ROBOT ACTIVITY MONITORING SYSTEM
// Enhanced JavaScript for UI/UX Improvements
// ============================================

(function() {
    'use strict';

    // ============================================
    // DOM READY
    // ============================================
    document.addEventListener('DOMContentLoaded', function() {
        initializeApp();
    });

    function initializeApp() {
        initToasts();
        initFormValidation();
        initSearchFunctionality();
        initTableEnhancements();
        initAccessibilityFeatures();
        initSmoothScrolling();
        initLoadingStates();
        initAnimations();
    }

    // ============================================
    // TOAST NOTIFICATIONS
    // ============================================
    function initToasts() {
        const toastElements = document.querySelectorAll('.toast');
        
        toastElements.forEach(function(toastEl) {
            const toast = new bootstrap.Toast(toastEl, {
                autohide: true,
                delay: 5000
            });
            toast.show();
            
            // Add accessibility announcement
            announceToScreen(toastEl.querySelector('.toast-body').textContent);
        });
    }

    // ============================================
    // FORM VALIDATION & ENHANCEMENT
    // ============================================
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(function(form) {
            // Add real-time validation
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(function(input) {
                // Add input icons
                enhanceInputField(input);
                
                // Real-time validation
                input.addEventListener('blur', function() {
                    validateField(this);
                });
                
                input.addEventListener('input', function() {
                    if (this.classList.contains('is-invalid')) {
                        validateField(this);
                    }
                });
            });
            
            // Form submission handling
            form.addEventListener('submit', function(e) {
                let isValid = true;
                
                inputs.forEach(function(input) {
                    if (!validateField(input)) {
                        isValid = false;
                    }
                });
                
                if (!isValid) {
                    e.preventDefault();
                    showFormError('Please fix the errors before submitting.');
                } else {
                    showLoadingState(this);
                }
            });
        });
    }

    function validateField(field) {
        if (!field.hasAttribute('required') && field.value.trim() === '') {
            return true;
        }
        
        const isValid = field.checkValidity();
        
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
        }
        
        return isValid;
    }

    function enhanceInputField(input) {
        const parent = input.parentElement;
        
        // Add character counter for text inputs with maxlength
        if ((input.type === 'text' || input.tagName === 'TEXTAREA') && input.hasAttribute('maxlength')) {
            const maxLength = input.getAttribute('maxlength');
            const counter = document.createElement('small');
            counter.className = 'form-text text-muted char-counter';
            counter.textContent = `0 / ${maxLength}`;
            
            input.addEventListener('input', function() {
                counter.textContent = `${this.value.length} / ${maxLength}`;
                
                if (this.value.length > maxLength * 0.9) {
                    counter.style.color = 'var(--warning)';
                } else {
                    counter.style.color = 'var(--text-muted)';
                }
            });
            
            parent.appendChild(counter);
        }
    }

    function showFormError(message) {
        const alert = document.createElement('div');
        alert.className = 'alert alert-danger fade-in';
        alert.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
        alert.setAttribute('role', 'alert');
        
        const form = document.querySelector('form');
        form.insertBefore(alert, form.firstChild);
        
        setTimeout(() => alert.remove(), 5000);
        
        announceToScreen(message);
    }

    function showLoadingState(form) {
        const submitBtn = form.querySelector('input[type="submit"], button[type="submit"]');
        
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.dataset.originalText = submitBtn.value || submitBtn.textContent;
            
            if (submitBtn.tagName === 'INPUT') {
                submitBtn.value = 'Processing...';
            } else {
                submitBtn.innerHTML = '<span class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px; display: inline-block; margin-right: 8px;"></span> Processing...';
            }
        }
    }

    // ============================================
    // SEARCH FUNCTIONALITY
    // ============================================
    function initSearchFunctionality() {
        const searchInputs = document.querySelectorAll('[data-search-target]');
        
        searchInputs.forEach(function(searchInput) {
            const targetSelector = searchInput.dataset.searchTarget;
            
            searchInput.addEventListener('input', debounce(function() {
                const searchTerm = this.value.toLowerCase().trim();
                const items = document.querySelectorAll(targetSelector);
                let visibleCount = 0;
                
                items.forEach(function(item) {
                    const text = item.textContent.toLowerCase();
                    const shouldShow = text.includes(searchTerm);
                    
                    item.style.display = shouldShow ? '' : 'none';
                    
                    if (shouldShow) {
                        visibleCount++;
                        item.classList.add('fade-in');
                    }
                });
                
                // Show/hide empty state
                updateEmptyState(items[0]?.parentElement, visibleCount, searchTerm);
                
                // Announce results for screen readers
                announceToScreen(`${visibleCount} results found`);
            }, 300));
        });
    }

    function updateEmptyState(container, count, searchTerm) {
        if (!container) return;
        
        let emptyState = container.querySelector('.search-empty-state');
        
        if (count === 0 && searchTerm) {
            if (!emptyState) {
                emptyState = document.createElement('div');
                emptyState.className = 'empty-state search-empty-state';
                emptyState.innerHTML = `
                    <div class="empty-state-icon"><i class="fas fa-search"></i></div>
                    <div class="empty-state-title">No results found</div>
                    <div class="empty-state-text">Try adjusting your search terms</div>
                `;
                container.appendChild(emptyState);
            }
            emptyState.style.display = 'block';
        } else if (emptyState) {
            emptyState.style.display = 'none';
        }
    }

    // ============================================
    // TABLE ENHANCEMENTS
    // ============================================
    function initTableEnhancements() {
        const tables = document.querySelectorAll('.table');
        
        tables.forEach(function(table) {
            // Add row numbers
            const tbody = table.querySelector('tbody');
            if (tbody) {
                const rows = tbody.querySelectorAll('tr');
                rows.forEach((row, index) => {
                    row.dataset.rowIndex = index + 1;
                });
            }
            
            // Add sorting capability
            const headers = table.querySelectorAll('th[data-sortable]');
            headers.forEach(function(header) {
                header.style.cursor = 'pointer';
                header.innerHTML += ' <i class="fas fa-sort text-muted" style="font-size: 0.8rem;"></i>';
                
                header.addEventListener('click', function() {
                    sortTable(table, this);
                });
            });
            
            // Highlight row on hover with better accessibility
            if (tbody) {
                tbody.querySelectorAll('tr').forEach(function(row) {
                    row.setAttribute('tabindex', '0');
                    row.addEventListener('keypress', function(e) {
                        if (e.key === 'Enter') {
                            const link = row.querySelector('a');
                            if (link) link.click();
                        }
                    });
                });
            }
        });
    }

    function sortTable(table, header) {
        const tbody = table.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));
        const columnIndex = Array.from(header.parentElement.children).indexOf(header);
        const currentOrder = header.dataset.order || 'asc';
        const newOrder = currentOrder === 'asc' ? 'desc' : 'asc';
        
        rows.sort((a, b) => {
            const aValue = a.cells[columnIndex].textContent.trim();
            const bValue = b.cells[columnIndex].textContent.trim();
            
            const comparison = aValue.localeCompare(bValue, undefined, { numeric: true });
            return newOrder === 'asc' ? comparison : -comparison;
        });
        
        // Update table
        rows.forEach(row => tbody.appendChild(row));
        
        // Update header indicators
        table.querySelectorAll('th i').forEach(i => {
            i.className = 'fas fa-sort text-muted';
        });
        
        const icon = header.querySelector('i');
        icon.className = `fas fa-sort-${newOrder === 'asc' ? 'up' : 'down'} text-primary`;
        header.dataset.order = newOrder;
        
        announceToScreen(`Sorted by ${header.textContent.trim()} ${newOrder}ending`);
    }

    // ============================================
    // ACCESSIBILITY FEATURES
    // ============================================
    function initAccessibilityFeatures() {
        // Keyboard navigation for cards
        const cards = document.querySelectorAll('.feature-card, .data-card');
        cards.forEach(function(card) {
            const link = card.querySelector('a');
            if (link) {
                card.setAttribute('tabindex', '0');
                card.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        link.click();
                    }
                });
            }
        });
        
        // Focus management for modals
        document.addEventListener('shown.bs.modal', function(e) {
            const modal = e.target;
            const focusable = modal.querySelector('input, button, select, textarea, a');
            if (focusable) focusable.focus();
        });
        
        // Announce page changes
        const pageTitle = document.querySelector('h1');
        if (pageTitle) {
            announceToScreen(`${pageTitle.textContent} page loaded`);
        }
    }

    function announceToScreen(message) {
        let announcer = document.getElementById('aria-announcer');
        
        if (!announcer) {
            announcer = document.createElement('div');
            announcer.id = 'aria-announcer';
            announcer.setAttribute('role', 'status');
            announcer.setAttribute('aria-live', 'polite');
            announcer.setAttribute('aria-atomic', 'true');
            announcer.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
            document.body.appendChild(announcer);
        }
        
        announcer.textContent = '';
        setTimeout(() => {
            announcer.textContent = message;
        }, 100);
    }

    // ============================================
    // SMOOTH SCROLLING
    // ============================================
    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    target.focus();
                }
            });
        });
    }

    // ============================================
    // LOADING STATES
    // ============================================
    function initLoadingStates() {
        // Show loading state for navigation links
        const navLinks = document.querySelectorAll('a[asp-page], a[href*="/"]');
        navLinks.forEach(function(link) {
            if (!link.hasAttribute('data-no-loading')) {
                link.addEventListener('click', function() {
                    if (this.href && !this.href.includes('#')) {
                        showPageLoadingIndicator();
                    }
                });
            }
        });
    }

    function showPageLoadingIndicator() {
        const indicator = document.createElement('div');
        indicator.id = 'page-loading';
        indicator.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: var(--accent-primary);
            z-index: 99999;
            animation: loading-bar 1s ease-in-out infinite;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes loading-bar {
                0% { transform: translateX(-100%); }
                50% { transform: translateX(0); }
                100% { transform: translateX(100%); }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(indicator);
    }

    // ============================================
    // ANIMATIONS
    // ============================================
    function initAnimations() {
        // Intersection Observer for scroll animations
        const animatedElements = document.querySelectorAll('.feature-card, .data-card, .announcement-section');
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('slide-up');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(function(el) {
            observer.observe(el);
        });
    }

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func.apply(this, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ============================================
    // GLOBAL EXPOSURE
    // ============================================
    window.RAMS = {
        showToast: function(message, type = 'info') {
            const toastContainer = document.querySelector('.toast-container') || createToastContainer();
            const toast = createToast(message, type);
            toastContainer.appendChild(toast);
            
            const bsToast = new bootstrap.Toast(toast);
            bsToast.show();
            
            toast.addEventListener('hidden.bs.toast', () => toast.remove());
        },
        announceToScreen: announceToScreen
    };

    function createToastContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container position-fixed top-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
        return container;
    }

    function createToast(message, type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        const colors = {
            success: 'bg-success',
            error: 'bg-danger',
            warning: 'bg-warning',
            info: 'bg-info'
        };
        
        const toast = document.createElement('div');
        toast.className = `toast align-items-center text-white ${colors[type]} border-0`;
        toast.setAttribute('role', 'alert');
        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fas ${icons[type]} me-2"></i>${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `;
        
        return toast;
    }

})();
