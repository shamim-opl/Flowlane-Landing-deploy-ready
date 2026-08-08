/* @ds-bundle: {"format":4,"namespace":"ShamimDesignSystem_a1d755","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"AvatarGroup","sourcePath":"components/data-display/Avatar.jsx"},{"name":"Badge","sourcePath":"components/data-display/Badge.jsx"},{"name":"Card","sourcePath":"components/data-display/Card.jsx"},{"name":"ProgressBar","sourcePath":"components/data-display/ProgressBar.jsx"},{"name":"StatCard","sourcePath":"components/data-display/StatCard.jsx"},{"name":"Tag","sourcePath":"components/data-display/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"f48b98ccd2c7","components/buttons/IconButton.jsx":"aea04971e3b8","components/data-display/Avatar.jsx":"6fe2940c4d17","components/data-display/Badge.jsx":"c3eb08bf913f","components/data-display/Card.jsx":"054112bd7519","components/data-display/ProgressBar.jsx":"75de6d9cfb2c","components/data-display/StatCard.jsx":"759f2e9b1f63","components/data-display/Tag.jsx":"eb2525544a5c","components/feedback/Dialog.jsx":"bfdb6eadfd12","components/feedback/Toast.jsx":"c6a640cee797","components/feedback/Tooltip.jsx":"2c1295f3a0f6","components/forms/Checkbox.jsx":"230cf60bd526","components/forms/Input.jsx":"dd345dc87631","components/forms/Radio.jsx":"5fa862de8f44","components/forms/Select.jsx":"666a437d9c8b","components/forms/Switch.jsx":"512986f58d91","components/navigation/Tabs.jsx":"d3ef0bba166c","ui_kits/dashboard/AddTaskDialog.jsx":"5d164402bce1","ui_kits/dashboard/KanbanBoard.jsx":"56bc9836e5c2","ui_kits/dashboard/Sidebar.jsx":"2720180f39a4","ui_kits/dashboard/TopBar.jsx":"ce84bf9b7f0c","ui_kits/marketing-site/Features.jsx":"e806554ca306","ui_kits/marketing-site/Footer.jsx":"40e91bfb4f8b","ui_kits/marketing-site/Header.jsx":"ccb178dba27c","ui_kits/marketing-site/Hero.jsx":"702298c698d4","ui_kits/marketing-site/Stats.jsx":"6319db7adb9e","ui_kits/marketing-site/Steps.jsx":"c02470c5c752"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ShamimDesignSystem_a1d755 = window.ShamimDesignSystem_a1d755 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: {
    height: '40px',
    padding: '0 16px',
    fontSize: 'var(--text-small-size)'
  },
  md: {
    height: '52px',
    padding: '0 24px',
    fontSize: 'var(--text-body-size)'
  },
  lg: {
    height: '60px',
    padding: '0 32px',
    fontSize: 'var(--text-body-lg-size)'
  }
};
const variants = {
  primary: {
    background: 'var(--color-primary)',
    color: 'var(--color-on-primary)',
    border: '1px solid transparent'
  },
  secondary: {
    background: 'var(--color-primary-surface)',
    color: 'var(--color-primary-hover)',
    border: '1px solid transparent'
  },
  outline: {
    background: 'transparent',
    color: 'var(--color-heading)',
    border: '1px solid var(--color-border-strong)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--color-heading)',
    border: '1px solid transparent'
  }
};
const hoverVariants = {
  primary: {
    background: 'var(--color-primary-hover)'
  },
  secondary: {
    background: 'var(--primary-100)'
  },
  outline: {
    background: 'var(--color-surface)'
  },
  ghost: {
    background: 'var(--color-surface)'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  disabled = false,
  children,
  onClick,
  style,
  ...rest
}) {
  const base = variants[variant] || variants.primary;
  const hover = hoverVariants[variant] || hoverVariants.primary;
  const sz = sizes[size] || sizes.md;
  const [isHover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    onClick: onClick,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background var(--duration-standard) var(--ease-standard), transform .15s',
      opacity: disabled ? 0.5 : 1,
      ...sz,
      ...base,
      ...(isHover && !disabled ? hover : {}),
      transform: isHover && !disabled ? 'translateY(-1px)' : 'none',
      ...style
    }
  }, rest), icon && iconPosition === 'left' && icon, children, icon && iconPosition === 'right' && icon);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  disabled = false,
  onClick,
  'aria-label': ariaLabel
}) {
  const dims = {
    sm: '32px',
    md: '40px',
    lg: '48px'
  }[size] || '40px';
  const [isHover, setHover] = React.useState(false);
  const bg = variant === 'filled' ? 'var(--color-primary)' : isHover ? 'var(--color-surface)' : 'transparent';
  const color = variant === 'filled' ? 'var(--color-on-primary)' : 'var(--color-heading)';
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": ariaLabel,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: dims,
      height: dims,
      borderRadius: 'var(--radius-pill)',
      border: variant === 'outline' ? '1px solid var(--color-border-strong)' : 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: bg,
      color,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background var(--duration-standard) var(--ease-standard)'
    }
  }, icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
const sizes = {
  sm: 24,
  md: 32,
  lg: 40
};
const palette = ['#6C63FF', '#F79009', '#12B76A', '#F04438', '#0EA5E9'];
function Avatar({
  name = '',
  size = 'md',
  src,
  index = 0
}) {
  const px = sizes[size] || 32;
  const initials = name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: px,
      height: px,
      borderRadius: '50%',
      overflow: 'hidden',
      flexShrink: 0,
      background: src ? 'var(--color-surface)' : palette[index % palette.length],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid #fff',
      color: '#fff',
      fontSize: px * 0.4,
      fontWeight: 600,
      fontFamily: 'var(--font-sans)'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials);
}
function AvatarGroup({
  children,
  max = 4
}) {
  const items = React.Children.toArray(children);
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, shown.map((child, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      marginLeft: i === 0 ? 0 : '-8px'
    }
  }, child)), rest > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: '-8px',
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'var(--color-surface)',
      border: '2px solid #fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 'var(--text-caption-size)',
      fontWeight: 600,
      color: 'var(--color-body)'
    }
  }, "+", rest));
}
Object.assign(__ds_scope, { Avatar, AvatarGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Badge.jsx
try { (() => {
const tones = {
  neutral: {
    bg: 'var(--color-surface)',
    color: 'var(--color-body)'
  },
  primary: {
    bg: 'var(--color-primary-surface)',
    color: 'var(--color-primary-hover)'
  },
  success: {
    bg: 'var(--color-success-surface)',
    color: 'var(--success-700)'
  },
  warning: {
    bg: 'var(--color-warning-surface)',
    color: 'var(--warning-700)'
  },
  error: {
    bg: 'var(--color-error-surface)',
    color: 'var(--error-700)'
  }
};
function Badge({
  children,
  tone = 'neutral',
  dot = false
}) {
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 10px',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.color,
      fontSize: 'var(--text-caption-size)',
      fontWeight: 600,
      fontFamily: 'var(--font-sans)'
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: t.color
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Card.jsx
try { (() => {
function Card({
  children,
  padding = 'var(--space-5)',
  hoverable = false,
  style
}) {
  const [isHover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => hoverable && setHover(true),
    onMouseLeave: () => hoverable && setHover(false),
    style: {
      background: '#fff',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding,
      boxShadow: isHover ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
      transform: isHover ? 'translateY(-2px)' : 'none',
      transition: 'box-shadow var(--duration-standard) var(--ease-standard), transform var(--duration-standard) var(--ease-standard)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/ProgressBar.jsx
try { (() => {
function ProgressBar({
  value = 0,
  segments,
  color = 'var(--color-primary)',
  height = 8
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      width: '100%',
      height,
      borderRadius: 'var(--radius-pill)',
      overflow: 'hidden',
      background: 'var(--color-surface)'
    }
  }, segments ? segments.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: `${s.value}%`,
      background: s.color
    }
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${value}%`,
      background: color,
      transition: 'width var(--duration-standard) var(--ease-standard)'
    }
  }));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/StatCard.jsx
try { (() => {
function StatCard({
  value,
  label,
  icon,
  tinted = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: tinted ? 'linear-gradient(180deg,var(--primary-50),#fff)' : '#fff',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-5)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)',
      boxShadow: 'var(--shadow-card)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-h3-size)',
      fontWeight: 700,
      color: 'var(--color-heading)'
    }
  }, value), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: 'var(--color-primary)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, icon)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--color-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Tag.jsx
try { (() => {
function Tag({
  children,
  onRemove,
  color = 'var(--color-primary)'
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 6px 4px 10px',
      borderRadius: '8px',
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      fontSize: 'var(--text-caption-size)',
      fontWeight: 500,
      color: 'var(--color-heading)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '2px',
      background: color
    }
  }), children, onRemove && /*#__PURE__*/React.createElement("button", {
    onClick: onRemove,
    "aria-label": "Remove",
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: 'var(--color-muted)',
      padding: 0,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 10 10",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1L9 9M9 1L1 9",
    stroke: "currentColor",
    strokeWidth: "1.4",
    strokeLinecap: "round"
  }))));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  onClose,
  title,
  children,
  footer
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(16,24,40,.4)',
      backdropFilter: 'blur(2px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-modal)',
      width: '420px',
      maxWidth: '90vw',
      padding: 'var(--space-6)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      fontFamily: 'var(--font-sans)',
      animation: 'dc-dialog-in .3s cubic-bezier(.4,0,.2,1)'
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes dc-dialog-in{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 'var(--text-h4-size)',
      fontWeight: 600,
      color: 'var(--color-heading)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: 'var(--color-muted)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 2L16 16M16 2L2 16",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--color-body)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-3)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const tones = {
  success: {
    icon: '✓',
    color: 'var(--color-success)'
  },
  error: {
    icon: '!',
    color: 'var(--color-error)'
  },
  info: {
    icon: 'i',
    color: 'var(--color-primary)'
  }
};
function Toast({
  tone = 'info',
  title,
  description,
  onClose
}) {
  const t = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'flex-start',
      background: '#fff',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-modal)',
      padding: 'var(--space-4)',
      width: '320px',
      fontFamily: 'var(--font-sans)',
      animation: 'dc-toast-in .3s cubic-bezier(.4,0,.2,1)'
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes dc-toast-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      background: t.color,
      color: '#fff',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 13,
      fontWeight: 700
    }
  }, t.icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 'var(--text-small-size)',
      color: 'var(--color-heading)'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--color-body)',
      marginTop: 2
    }
  }, description)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: 'var(--color-muted)'
    }
  }, "\u2715"));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  children,
  position = 'top'
}) {
  const [show, setShow] = React.useState(false);
  const posStyle = {
    top: {
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)'
    },
    bottom: {
      top: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)'
    }
  }[position] || {};
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      ...posStyle,
      background: 'var(--color-heading)',
      color: '#fff',
      padding: '6px 10px',
      borderRadius: '8px',
      fontSize: 'var(--text-caption-size)',
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-sans)',
      boxShadow: 'var(--shadow-card-hover)',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked = false,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      display: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: '20px',
      height: '20px',
      borderRadius: '6px',
      flexShrink: 0,
      border: `1px solid ${checked ? 'var(--color-primary)' : 'var(--color-border-strong)'}`,
      background: checked ? 'var(--color-primary)' : '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background var(--duration-standard), border-color var(--duration-standard)'
    }
  }, checked && /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "10",
    viewBox: "0 0 12 10",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 5L4.5 8.5L11 1.5",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--color-heading)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  placeholder,
  type = 'text',
  icon,
  error,
  helperText,
  disabled = false,
  value,
  onChange,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-sans)'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 600,
      color: 'var(--color-heading)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      height: '52px',
      padding: '0 16px',
      borderRadius: 'var(--radius-sm)',
      background: disabled ? 'var(--color-surface)' : '#fff',
      border: `1px solid ${error ? 'var(--color-error)' : focused ? 'var(--color-primary)' : 'var(--color-border-strong)'}`,
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      transition: 'box-shadow var(--duration-standard) var(--ease-standard), border-color var(--duration-standard)'
    }
  }, icon, /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    placeholder: placeholder,
    disabled: disabled,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      fontSize: 'var(--text-body-size)',
      color: 'var(--color-heading)',
      background: 'transparent',
      fontFamily: 'inherit'
    }
  }, rest))), (helperText || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: error ? 'var(--color-error)' : 'var(--color-muted)'
    }
  }, error || helperText));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked = false,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      display: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      flexShrink: 0,
      border: `1px solid ${checked ? 'var(--color-primary)' : 'var(--color-border-strong)'}`,
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      background: 'var(--color-primary)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--color-heading)'
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select...'
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-sans)'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 600,
      color: 'var(--color-heading)'
    }
  }, label), /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      height: '52px',
      padding: '0 16px',
      borderRadius: 'var(--radius-sm)',
      background: '#fff',
      border: `1px solid ${focused ? 'var(--color-primary)' : 'var(--color-border-strong)'}`,
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      fontSize: 'var(--text-body-size)',
      color: 'var(--color-heading)',
      fontFamily: 'inherit',
      outline: 'none',
      appearance: 'none'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked = false,
  onChange,
  disabled = false,
  label
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange({
      target: {
        checked: !checked
      }
    }),
    style: {
      width: '44px',
      height: '26px',
      borderRadius: 'var(--radius-pill)',
      padding: '3px',
      background: checked ? 'var(--color-primary)' : 'var(--neutral-200)',
      transition: 'background var(--duration-standard) var(--ease-standard)',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 1px 2px rgba(16,24,40,.2)',
      transform: checked ? 'translateX(18px)' : 'translateX(0)',
      transition: 'transform var(--duration-standard) var(--ease-standard)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--color-heading)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      borderBottom: '1px solid var(--color-border)',
      fontFamily: 'var(--font-sans)'
    }
  }, tabs.map(t => {
    const active = t.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.value,
      onClick: () => onChange && onChange(t.value),
      style: {
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        padding: '12px 2px',
        position: 'relative',
        fontSize: 'var(--text-small-size)',
        fontWeight: 600,
        color: active ? 'var(--color-primary)' : 'var(--color-body)',
        transition: 'color var(--duration-standard) var(--ease-standard)'
      }
    }, t.label, active && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: '-1px',
        height: '2px',
        background: 'var(--color-primary)',
        borderRadius: '2px'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/AddTaskDialog.jsx
try { (() => {
function AddTaskDialog({
  open,
  onClose,
  onAdd
}) {
  const {
    Dialog,
    Input,
    Select,
    Button
  } = window.ShamimDesignSystem_a1d755;
  const [title, setTitle] = React.useState('');
  return /*#__PURE__*/React.createElement(Dialog, {
    open: open,
    onClose: onClose,
    title: "Add task",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      onClick: () => {
        onAdd(title || 'New task');
        setTitle('');
      }
    }, "Save"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Task title",
    placeholder: "e.g. Review onboarding flow",
    value: title,
    onChange: e => setTitle(e.target.value)
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Column",
    options: [{
      value: 'todo',
      label: 'To Do'
    }, {
      value: 'progress',
      label: 'In Process'
    }],
    placeholder: "Choose column"
  })));
}
window.DashAddTaskDialog = AddTaskDialog;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/AddTaskDialog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/KanbanBoard.jsx
try { (() => {
function TaskCard({
  task
}) {
  const {
    Badge,
    AvatarGroup,
    Avatar
  } = window.ShamimDesignSystem_a1d755;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-4)',
      boxShadow: 'var(--shadow-card)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "primary"
  }, task.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 14,
      color: 'var(--color-heading)'
    }
  }, task.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--color-body)'
    }
  }, task.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(AvatarGroup, {
    max: 3
  }, task.people.map((p, i) => /*#__PURE__*/React.createElement(Avatar, {
    key: p,
    name: p,
    index: i,
    size: "sm"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--color-muted)'
    }
  }, task.comments, " comments")));
}
function KanbanBoard({
  columns
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 20,
      padding: '24px 32px',
      fontFamily: 'var(--font-sans)'
    }
  }, columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.name,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-heading)'
    }
  }, /*#__PURE__*/React.createElement("span", null, col.name), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-muted)'
    }
  }, col.tasks.length)), col.tasks.map(t => /*#__PURE__*/React.createElement(TaskCard, {
    key: t.title,
    task: t
  })))));
}
window.DashKanbanBoard = KanbanBoard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/KanbanBoard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/Sidebar.jsx
try { (() => {
function Sidebar({
  active,
  onNav
}) {
  const items = ['Dashboard', 'My Tasks', 'Boards', 'Reporting', 'Goals'];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 220,
      borderRight: '1px solid var(--color-border)',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      fontFamily: 'var(--font-sans)',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 18,
      color: 'var(--color-heading)',
      padding: '0 8px 24px'
    }
  }, "Shamim"), items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it,
    onClick: () => onNav(it),
    style: {
      textAlign: 'left',
      border: 'none',
      background: active === it ? 'var(--color-primary-surface)' : 'transparent',
      color: active === it ? 'var(--color-primary-hover)' : 'var(--color-body)',
      fontWeight: active === it ? 600 : 500,
      padding: '10px 12px',
      borderRadius: 'var(--radius-sm)',
      fontSize: 14,
      cursor: 'pointer'
    }
  }, it)));
}
window.DashSidebar = Sidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/TopBar.jsx
try { (() => {
function TopBar({
  onAdd
}) {
  const {
    Input,
    Button,
    AvatarGroup,
    Avatar
  } = window.ShamimDesignSystem_a1d755;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 32px',
      borderBottom: '1px solid var(--color-border)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-h4-size)',
      fontWeight: 600,
      color: 'var(--color-heading)'
    }
  }, "Task Boards"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--color-muted)'
    }
  }, "Marketing project")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "Search tasks",
    style: {
      width: 200
    }
  }), /*#__PURE__*/React.createElement(AvatarGroup, {
    max: 4
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Henry Mason",
    index: 0
  }), /*#__PURE__*/React.createElement(Avatar, {
    name: "Moni Roy",
    index: 1
  }), /*#__PURE__*/React.createElement(Avatar, {
    name: "Liam Parker",
    index: 2
  })), /*#__PURE__*/React.createElement(Button, {
    onClick: onAdd
  }, "+ Add Task")));
}
window.DashTopBar = TopBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/TopBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Features.jsx
try { (() => {
function Features() {
  const {
    Card
  } = window.ShamimDesignSystem_a1d755;
  const items = [{
    title: 'Smart Task Organization',
    desc: 'Create, categorize, and prioritize tasks with ease using flexible lists, boards, and timelines.'
  }, {
    title: 'Automated Workflows',
    desc: 'Streamline your workflow with automation for tasks, updates, and reminders.'
  }, {
    title: 'Real-Time Progress Tracking',
    desc: 'Track deadlines, milestones, and performance with live status indicators.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 64px',
      maxWidth: 1280,
      margin: '0 auto',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      textAlign: 'center',
      fontSize: 'var(--text-h2-size)',
      lineHeight: 'var(--text-h2-lh)',
      color: 'var(--color-heading)',
      margin: '0 0 12px'
    }
  }, "Unlock Premium Benefits With", /*#__PURE__*/React.createElement("br", null), "Our Advanced Features."), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      color: 'var(--color-body)',
      margin: '0 0 48px'
    }
  }, "Unlock premium benefits with advanced features designed to scale."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24
    }
  }, items.map(it => /*#__PURE__*/React.createElement(Card, {
    key: it.title,
    hoverable: true
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-h4-size)',
      color: 'var(--color-heading)',
      margin: '0 0 8px'
    }
  }, it.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--color-body)',
      margin: 0
    }
  }, it.desc)))));
}
window.MarketingFeatures = Features;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Features.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Footer.jsx
try { (() => {
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--color-border)',
      padding: '32px 64px',
      display: 'flex',
      justifyContent: 'space-between',
      maxWidth: 1280,
      margin: '0 auto',
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      color: 'var(--color-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Shamim. All rights reserved."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--color-muted)'
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--color-muted)'
    }
  }, "Terms")));
}
window.MarketingFooter = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Header.jsx
try { (() => {
function Header({
  onCta
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 64px',
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 20,
      color: 'var(--color-heading)',
      fontFamily: 'var(--font-sans)'
    }
  }, "Shamim"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 32,
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--color-heading)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'inherit'
    }
  }, "Home"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'inherit'
    }
  }, "Features"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'inherit'
    }
  }, "Why Choose"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'inherit'
    }
  }, "Testimonial"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'inherit'
    }
  }, "Pricing")), /*#__PURE__*/React.createElement(window.ShamimDesignSystem_a1d755.Button, {
    variant: "ghost",
    style: {
      background: 'var(--color-heading)',
      color: '#fff'
    },
    onClick: onCta
  }, "Contact Us"));
}
window.MarketingHeader = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Hero.jsx
try { (() => {
function Hero() {
  const {
    Button
  } = window.ShamimDesignSystem_a1d755;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      textAlign: 'center',
      padding: '64px 24px 0',
      background: 'radial-gradient(120% 100% at 50% 0%, var(--primary-50), #fff 60%)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--text-h1-size)',
      lineHeight: 'var(--text-h1-lh)',
      fontWeight: 700,
      color: 'var(--color-heading)',
      margin: '0 auto 20px',
      maxWidth: 780,
      fontFamily: 'var(--font-sans)'
    }
  }, "Simplify Task Management", /*#__PURE__*/React.createElement("br", null), "Boost Productivity"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--text-body-lg-size)',
      color: 'var(--color-body)',
      margin: '0 auto 32px',
      maxWidth: 520,
      fontFamily: 'var(--font-sans)'
    }
  }, "Easily manage tasks and enhance productivity from start to finish."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center',
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg"
  }, "Get Started Free"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "outline"
  }, "Book a Demo")), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1000,
      margin: '0 auto',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-modal)',
      border: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../uploads/f2829744d7b445579134bba9f88e379f.jpg",
    alt: "",
    style: {
      width: '100%',
      display: 'block',
      objectFit: 'cover',
      objectPosition: 'top',
      height: 460
    }
  })));
}
window.MarketingHero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Stats.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Stats() {
  const {
    StatCard
  } = window.ShamimDesignSystem_a1d755;
  const items = [{
    value: '40%',
    label: 'Faster task completion and automated workflows.'
  }, {
    value: '3x',
    label: 'Higher team alignment and real-time updates.'
  }, {
    value: '100%',
    label: 'Real-time insights across and track progress bottlenecks.'
  }, {
    value: '10k+',
    label: 'Active users. Startups, agencies, and growing teams.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 64px 96px',
      maxWidth: 1280,
      margin: '0 auto',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      textAlign: 'center',
      fontSize: 'var(--text-h2-size)',
      lineHeight: 'var(--text-h2-lh)',
      color: 'var(--color-heading)',
      margin: '0 0 12px'
    }
  }, "Why Teams Choose Shamim"), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      color: 'var(--color-body)',
      margin: '0 0 48px'
    }
  }, "Trusted by teams to manage work more efficiently."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(StatCard, _extends({
    key: it.value
  }, it, {
    tinted: i % 2 === 0
  })))));
}
window.MarketingStats = Stats;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Stats.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Steps.jsx
try { (() => {
function Steps() {
  const steps = [{
    n: '01',
    title: 'Simple And Fast Setup',
    desc: 'Create an account and get started in seconds — no credit card required.'
  }, {
    n: '02',
    title: 'Work Together Effortlessly',
    desc: 'Invite your team and organize work across shared boards.'
  }, {
    n: '03',
    title: 'Monitor Your Progress',
    desc: 'Track deadlines and milestones with real-time status updates.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 64px 96px',
      maxWidth: 1280,
      margin: '0 auto',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      textAlign: 'center',
      fontSize: 'var(--text-h2-size)',
      lineHeight: 'var(--text-h2-lh)',
      color: 'var(--color-heading)',
      margin: '0 0 48px'
    }
  }, "Get Started In Just 3 Easy Steps"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      maxWidth: 640,
      margin: '0 auto'
    }
  }, steps.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'flex-start',
      padding: 'var(--space-5)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'var(--color-primary)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      flexShrink: 0
    }
  }, s.n), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: 'var(--color-heading)',
      marginBottom: 4
    }
  }, s.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--color-body)'
    }
  }, s.desc))))));
}
window.MarketingSteps = Steps;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Steps.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.AvatarGroup = __ds_scope.AvatarGroup;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
