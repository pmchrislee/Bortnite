/**
 * Stitch Game UI Components Library
 * Reusable components for the game interface system
 */

class StitchComponents {
    constructor() {
        this.components = new Map();
        this.init();
    }

    init() {
        this.registerComponents();
    }

    registerComponents() {
        // Navigation Components
        this.components.set('nav-item', this.createNavItem);
        this.components.set('nav-section', this.createNavSection);
        
        // UI Components
        this.components.set('button', this.createButton);
        this.components.set('card', this.createCard);
        this.components.set('modal', this.createModal);
        this.components.set('progress-bar', this.createProgressBar);
        this.components.set('currency-display', this.createCurrencyDisplay);
        this.components.set('avatar', this.createAvatar);
        this.components.set('item-grid', this.createItemGrid);
        this.components.set('timer', this.createTimer);
        
        // Game-specific Components
        this.components.set('battle-pass-tier', this.createBattlePassTier);
        this.components.set('shop-item', this.createShopItem);
        this.components.set('pet-card', this.createPetCard);
        this.components.set('trading-interface', this.createTradingInterface);
    }

    // Navigation Components
    createNavItem(config) {
        const { icon, text, active = false, onClick } = config;
        return `
            <button onclick="${onClick}" class="nav-item w-full text-left p-3 rounded-lg hover:bg-white/10 transition-colors ${active ? 'bg-primary/20 text-primary' : 'text-white'}">
                <span class="material-symbols-outlined text-primary mr-3">${icon}</span>
                <span class="text-white">${text}</span>
            </button>
        `;
    }

    createNavSection(config) {
        const { title, items } = config;
        return `
            <div class="mb-6">
                <h3 class="text-white/70 text-sm font-bold uppercase tracking-wider mb-3">${title}</h3>
                <div class="space-y-1">
                    ${items.map(item => this.createNavItem(item)).join('')}
                </div>
            </div>
        `;
    }

    // UI Components
    createButton(config) {
        const { 
            text, 
            variant = 'primary', 
            size = 'md', 
            icon = null, 
            onClick = null,
            disabled = false,
            fullWidth = false
        } = config;
        
        const variants = {
            primary: 'bg-primary text-white hover:bg-primary/80',
            secondary: 'bg-white/10 text-white hover:bg-white/20',
            danger: 'bg-red-500 text-white hover:bg-red-600',
            success: 'bg-green-500 text-white hover:bg-green-600'
        };
        
        const sizes = {
            sm: 'h-8 px-3 text-sm',
            md: 'h-10 px-4 text-base',
            lg: 'h-12 px-6 text-lg'
        };
        
        const classes = [
            'flex items-center justify-center gap-2 rounded-lg font-bold transition-colors',
            variants[variant],
            sizes[size],
            fullWidth ? 'w-full' : '',
            disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        ].filter(Boolean).join(' ');
        
        return `
            <button ${onClick ? `onclick="${onClick}"` : ''} 
                    class="${classes}" 
                    ${disabled ? 'disabled' : ''}>
                ${icon ? `<span class="material-symbols-outlined">${icon}</span>` : ''}
                <span>${text}</span>
            </button>
        `;
    }

    createCard(config) {
        const { 
            title, 
            content, 
            image = null, 
            actions = [], 
            variant = 'default',
            glass = false
        } = config;
        
        const variants = {
            default: 'bg-surface-dark border border-white/10',
            glass: 'bg-glass',
            primary: 'bg-primary/10 border border-primary/20'
        };
        
        const classes = [
            'rounded-xl p-4 shadow-lg',
            variants[variant]
        ].join(' ');
        
        return `
            <div class="${classes}">
                ${image ? `<div class="w-full aspect-video bg-cover bg-center rounded-lg mb-4" style="background-image: url('${image}')"></div>` : ''}
                ${title ? `<h3 class="text-white text-lg font-bold mb-2">${title}</h3>` : ''}
                <div class="text-white/70 text-sm mb-4">${content}</div>
                ${actions.length > 0 ? `
                    <div class="flex gap-2">
                        ${actions.map(action => this.createButton(action)).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }

    createModal(config) {
        const { title, content, actions = [], onClose } = config;
        return `
            <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div class="bg-surface-dark rounded-xl p-6 max-w-md w-full mx-4">
                    <div class="flex items-center justify-between mb-4">
                        <h2 class="text-white text-xl font-bold">${title}</h2>
                        <button onclick="${onClose}" class="text-white/70 hover:text-white">
                            <span class="material-symbols-outlined">close</span>
                        </button>
                    </div>
                    <div class="text-white/70 mb-6">${content}</div>
                    ${actions.length > 0 ? `
                        <div class="flex gap-2 justify-end">
                            ${actions.map(action => this.createButton(action)).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    createProgressBar(config) {
        const { value, max = 100, label = null, color = 'primary' } = config;
        const percentage = (value / max) * 100;
        
        const colors = {
            primary: 'bg-primary',
            success: 'bg-green-500',
            warning: 'bg-yellow-500',
            danger: 'bg-red-500'
        };
        
        return `
            <div class="w-full">
                ${label ? `<div class="flex justify-between text-sm text-white/70 mb-2">
                    <span>${label}</span>
                    <span>${value}/${max}</span>
                </div>` : ''}
                <div class="w-full bg-white/20 rounded-full h-2">
                    <div class="h-2 rounded-full ${colors[color]}" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
    }

    createCurrencyDisplay(config) {
        const { type, amount, icon } = config;
        const colors = {
            coins: 'text-yellow-400',
            gems: 'text-cyan-400',
            credits: 'text-green-400'
        };
        
        return `
            <div class="flex items-center gap-2 bg-glass px-3 py-1.5 rounded-full">
                <span class="material-symbols-outlined ${colors[type] || 'text-white'}">${icon}</span>
                <p class="text-white text-base font-bold">${amount}</p>
            </div>
        `;
    }

    createAvatar(config) {
        const { 
            src, 
            size = 'md', 
            border = false, 
            online = false,
            level = null
        } = config;
        
        const sizes = {
            sm: 'size-8',
            md: 'size-12',
            lg: 'size-16',
            xl: 'size-20'
        };
        
        return `
            <div class="relative">
                <div class="${sizes[size]} bg-cover bg-center rounded-full ${border ? 'border-2 border-primary/50' : ''}" 
                     style="background-image: url('${src}')">
                </div>
                ${online ? '<div class="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-surface-dark"></div>' : ''}
                ${level ? `<div class="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold px-1.5 py-0.5 rounded-full">${level}</div>` : ''}
            </div>
        `;
    }

    createItemGrid(config) {
        const { items, columns = 2 } = config;
        return `
            <div class="grid grid-cols-${columns} gap-4">
                ${items.map(item => `
                    <div class="relative bg-surface-dark rounded-lg p-3 border border-white/10 hover:border-primary/50 transition-colors">
                        <div class="aspect-square bg-cover bg-center rounded-lg mb-2" 
                             style="background-image: url('${item.image}')">
                        </div>
                        <h4 class="text-white font-bold text-sm mb-1">${item.name}</h4>
                        <p class="text-white/70 text-xs mb-2">${item.description}</p>
                        <div class="flex items-center justify-between">
                            <span class="text-primary font-bold">${item.price}</span>
                            <button class="bg-primary text-white px-3 py-1 rounded text-xs font-bold hover:bg-primary/80 transition-colors">
                                ${item.action || 'Buy'}
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    createTimer(config) {
        const { days, hours, minutes, seconds } = config;
        return `
            <div class="flex gap-4">
                <div class="flex flex-col items-center">
                    <div class="bg-surface-dark rounded-lg px-3 py-2 min-w-[60px] text-center">
                        <p class="text-white text-lg font-bold">${days}</p>
                    </div>
                    <p class="text-white/70 text-xs mt-1">Days</p>
                </div>
                <div class="flex flex-col items-center">
                    <div class="bg-surface-dark rounded-lg px-3 py-2 min-w-[60px] text-center">
                        <p class="text-white text-lg font-bold">${hours}</p>
                    </div>
                    <p class="text-white/70 text-xs mt-1">Hours</p>
                </div>
                <div class="flex flex-col items-center">
                    <div class="bg-surface-dark rounded-lg px-3 py-2 min-w-[60px] text-center">
                        <p class="text-white text-lg font-bold">${minutes}</p>
                    </div>
                    <p class="text-white/70 text-xs mt-1">Minutes</p>
                </div>
                <div class="flex flex-col items-center">
                    <div class="bg-surface-dark rounded-lg px-3 py-2 min-w-[60px] text-center">
                        <p class="text-white text-lg font-bold">${seconds}</p>
                    </div>
                    <p class="text-white/70 text-xs mt-1">Seconds</p>
                </div>
            </div>
        `;
    }

    // Game-specific Components
    createBattlePassTier(config) {
        const { 
            level, 
            rewards, 
            unlocked = false, 
            claimed = false,
            premium = false
        } = config;
        
        const statusClass = unlocked ? (claimed ? 'opacity-60' : 'border-cyan-400 shadow-[0_0_15px_rgba(56,189,248,0.4)]') : 'opacity-50';
        
        return `
            <div class="flex flex-col gap-2 rounded-xl bg-surface-dark p-3 border-2 ${statusClass}">
                <div class="relative aspect-square w-full rounded-lg bg-black/30 overflow-hidden">
                    <img class="h-full w-full object-cover ${!unlocked ? 'opacity-50' : ''}" 
                         src="${rewards.image}" alt="${rewards.name}">
                    <div class="absolute top-2 left-2 flex items-center justify-center bg-black/50 text-white text-xs font-bold w-8 h-8 rounded-full border-2 ${unlocked ? 'border-cyan-400' : 'border-primary/20'}">
                        ${level}
                    </div>
                    ${!unlocked ? '<span class="material-symbols-outlined absolute top-2 right-2 text-gray-400 text-lg">lock</span>' : ''}
                    ${premium ? '<span class="material-symbols-outlined absolute top-2 right-2 text-yellow-400 text-lg">workspace_premium</span>' : ''}
                </div>
                <div class="flex flex-col gap-1 px-1">
                    <p class="text-white text-base font-bold truncate">${rewards.name}</p>
                    <p class="text-gray-400 text-xs">${rewards.type}</p>
                </div>
                ${unlocked ? (claimed ? 
                    '<div class="flex min-w-[84px] cursor-not-allowed items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-transparent border border-primary/30 text-gray-400 text-sm font-bold gap-2"><span class="material-symbols-outlined text-base">check_circle</span>Claimed</div>' :
                    '<button class="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-cyan-500 text-background-dark text-sm font-bold">Claim</button>'
                ) : '<div class="flex min-w-[84px] items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary/20 text-gray-400 text-sm font-bold">Locked</div>'}
            </div>
        `;
    }

    createShopItem(config) {
        const { 
            name, 
            description, 
            price, 
            currency = 'diamond',
            image,
            rarity = 'common',
            onSale = false
        } = config;
        
        const rarityColors = {
            common: 'border-gray-400',
            uncommon: 'border-green-400',
            rare: 'border-blue-400',
            epic: 'border-purple-400',
            legendary: 'border-yellow-400'
        };
        
        return `
            <div class="flex flex-col gap-2 rounded-lg bg-surface-dark p-2 shadow-lg border ${rarityColors[rarity]}">
                <div class="relative w-full aspect-square bg-cover bg-center rounded-md" 
                     style="background-image: url('${image}')">
                    ${onSale ? '<div class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">SALE</div>' : ''}
                </div>
                <div class="flex flex-col px-1">
                    <p class="text-white text-base font-medium leading-tight">${name}</p>
                    <p class="text-white/70 text-sm mb-2">${description}</p>
                    <div class="flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-cyan-400 text-lg">${currency}</span>
                        <p class="text-white text-base font-bold">${price}</p>
                    </div>
                </div>
            </div>
        `;
    }

    createPetCard(config) {
        const { 
            name, 
            type, 
            rarity, 
            image, 
            price,
            abilities = []
        } = config;
        
        return `
            <div class="relative bg-cover bg-center flex flex-col gap-3 rounded-xl justify-end p-3 aspect-[3/4] overflow-hidden" 
                 style="background-image: linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 60%), url('${image}')">
                <span class="material-symbols-outlined absolute top-2 right-2 text-white bg-${rarity}-500 rounded-full p-1 text-sm">pets</span>
                <p class="text-white text-base font-bold leading-tight line-clamp-2">${name}</p>
                <div class="flex items-center gap-1.5 rounded-full bg-black/50 px-2 py-1 w-fit">
                    <span class="material-symbols-outlined text-cyan-400 text-sm">monetization_on</span>
                    <p class="text-white font-bold text-sm">${price}</p>
                </div>
            </div>
        `;
    }

    createTradingInterface(config) {
        const { 
            player1, 
            player2, 
            items1 = [], 
            items2 = [],
            currencies1 = {},
            currencies2 = {},
            status1 = 'ready',
            status2 = 'pending'
        } = config;
        
        return `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <!-- Player 1 Side -->
                <div class="flex flex-col gap-4 bg-surface-dark rounded-xl p-4 border border-white/10">
                    <div class="flex gap-4">
                        ${this.createAvatar({ src: player1.avatar, size: 'lg' })}
                        <div class="flex flex-col justify-center">
                            <p class="text-xl font-bold">${player1.name} (Level ${player1.level})</p>
                            <p class="text-white/70">${player1.username}</p>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-3 p-3 bg-background-dark rounded-lg min-h-[240px]">
                        ${items1.map(item => `
                            <div class="relative aspect-square bg-cover bg-center rounded-lg border-2 border-${item.rarity}-400" 
                                 style="background-image: url('${item.image}')">
                            </div>
                        `).join('')}
                    </div>
                    <div class="flex gap-4">
                        ${Object.entries(currencies1).map(([type, amount]) => 
                            this.createCurrencyDisplay({ type, amount, icon: type === 'coins' ? 'monetization_on' : 'diamond' })
                        ).join('')}
                    </div>
                </div>
                
                <!-- Player 2 Side -->
                <div class="flex flex-col gap-4 bg-surface-dark rounded-xl p-4 border border-white/10">
                    <div class="flex gap-4">
                        ${this.createAvatar({ src: player2.avatar, size: 'lg' })}
                        <div class="flex flex-col justify-center">
                            <p class="text-xl font-bold">${player2.name} (Level ${player2.level})</p>
                            <p class="text-white/70">${player2.username}</p>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-3 p-3 bg-background-dark rounded-lg min-h-[240px]">
                        ${items2.map(item => `
                            <div class="relative aspect-square bg-cover bg-center rounded-lg border-2 border-${item.rarity}-400" 
                                 style="background-image: url('${item.image}')">
                            </div>
                        `).join('')}
                    </div>
                    <div class="flex gap-4">
                        ${Object.entries(currencies2).map(([type, amount]) => 
                            this.createCurrencyDisplay({ type, amount, icon: type === 'coins' ? 'monetization_on' : 'diamond' })
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    // Utility Methods
    render(componentName, config) {
        const component = this.components.get(componentName);
        if (!component) {
            console.error(`Component '${componentName}' not found`);
            return '';
        }
        return component.call(this, config);
    }

    // Screen Builder
    buildScreen(config) {
        const { 
            title, 
            header, 
            content, 
            footer,
            navigation = true
        } = config;
        
        return `
            <div class="relative flex h-screen w-full flex-col overflow-hidden">
                ${header ? `<header class="bg-glass border-b border-white/10 p-4">${header}</header>` : ''}
                <main class="flex-1 overflow-y-auto">
                    ${content}
                </main>
                ${footer ? `<footer class="bg-glass border-t border-white/10 p-4">${footer}</footer>` : ''}
            </div>
        `;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StitchComponents;
} else {
    window.StitchComponents = StitchComponents;
}
