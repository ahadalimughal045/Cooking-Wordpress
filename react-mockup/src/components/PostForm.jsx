import React, { useState, useEffect } from 'react';
import { Plus, Trash, ArrowLeft, Save } from 'lucide-react';

const PRESET_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800', label: 'Tuscan Salmon' },
  { url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800', label: 'Tiramisu' },
  { url: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=800', label: 'Healthy Salad' },
  { url: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=800', label: 'Avocado Toast' },
  { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800', label: 'Pizza Margherita' },
  { url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=800', label: 'Pesto Pasta' }
];

export default function PostForm({ post, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Main Course');
  const [difficulty, setDifficulty] = useState('Easy');
  const [prepTime, setPrepTime] = useState(10);
  const [cookTime, setCookTime] = useState(15);
  const [servings, setServings] = useState(4);
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState(PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [ingredients, setIngredients] = useState(['']);
  const [instructions, setInstructions] = useState(['']);
  const [status, setStatus] = useState('Published');

  // Load existing post details if we are editing
  useEffect(() => {
    if (post) {
      setTitle(post.title || '');
      setCategory(post.category || 'Main Course');
      setDifficulty(post.difficulty || 'Easy');
      setPrepTime(post.prepTime || 10);
      setCookTime(post.cookTime || 15);
      setServings(post.servings || 4);
      setDescription(post.description || '');
      setContent(post.content || '');
      setCoverImage(post.coverImage || '');
      setIngredients(post.ingredients && post.ingredients.length > 0 ? post.ingredients : ['']);
      setInstructions(post.instructions && post.instructions.length > 0 ? post.instructions : ['']);
      setStatus(post.status || 'Published');
      
      const isPreset = PRESET_IMAGES.some(img => img.url === post.coverImage);
      if (!isPreset) {
        setCustomImageUrl(post.coverImage || '');
      }
    }
  }, [post]);

  const handleAddIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const handleRemoveIngredient = (index) => {
    const updated = ingredients.filter((_, idx) => idx !== index);
    setIngredients(updated.length > 0 ? updated : ['']);
  };

  const handleIngredientChange = (index, value) => {
    const updated = [...ingredients];
    updated[index] = value;
    setIngredients(updated);
  };

  const handleAddInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const handleRemoveInstruction = (index) => {
    const updated = instructions.filter((_, idx) => idx !== index);
    setInstructions(updated.length > 0 ? updated : ['']);
  };

  const handleInstructionChange = (index, value) => {
    const updated = [...instructions];
    updated[index] = value;
    setInstructions(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalImage = customImageUrl.trim() ? customImageUrl.trim() : coverImage;

    const postData = {
      title: title.trim(),
      category,
      difficulty,
      prepTime: Number(prepTime),
      cookTime: Number(cookTime),
      servings: Number(servings),
      description: description.trim(),
      content: content.trim(),
      coverImage: finalImage,
      ingredients: ingredients.filter(i => i.trim() !== ''),
      instructions: instructions.filter(i => i.trim() !== ''),
      status,
      author: post ? post.author : 'Admin Chef',
      date: post ? post.date : new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      }),
      readTime: Math.max(1, Math.ceil((content.split(/\s+/).length + ingredients.length * 5 + instructions.length * 8) / 180)),
      likes: post ? post.likes : 0,
      comments: post ? post.comments : []
    };

    if (post) {
      postData.id = post.id;
    }

    onSave(postData);
  };

  return (
    <div className="post-form-card fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button onClick={onCancel} className="btn-action" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <ArrowLeft size={16} />
          Back
        </button>
        <h2 style={{ fontSize: '24px' }}>{post ? 'Edit Cooking Post' : 'Add New Cooking Post'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="post-form">
        <div className="form-group">
          <label htmlFor="postTitle">Recipe Title</label>
          <input 
            type="text" 
            id="postTitle" 
            className="form-control" 
            placeholder="e.g. Grandma's Famous Lemon Meringue Pie"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-grid-3">
          <div className="form-group">
            <label htmlFor="postCategory">Category</label>
            <select 
              id="postCategory" 
              className="form-control" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Main Course">Main Course</option>
              <option value="Desserts">Desserts</option>
              <option value="Healthy">Healthy</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="postDifficulty">Difficulty</label>
            <select 
              id="postDifficulty" 
              className="form-control" 
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="postStatus">Publish Status</label>
            <select 
              id="postStatus" 
              className="form-control" 
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="form-grid-3">
          <div className="form-group">
            <label htmlFor="postPrep">Prep Time (mins)</label>
            <input 
              type="number" 
              id="postPrep" 
              className="form-control" 
              min="0"
              value={prepTime}
              onChange={(e) => setPrepTime(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="postCook">Cook Time (mins)</label>
            <input 
              type="number" 
              id="postCook" 
              className="form-control" 
              min="0"
              value={cookTime}
              onChange={(e) => setCookTime(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="postServings">Base Servings</label>
            <input 
              type="number" 
              id="postServings" 
              className="form-control" 
              min="1"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="postImage">Cover Image</label>
          <div className="recipe-image-options">
            {PRESET_IMAGES.map((img) => (
              <div 
                key={img.url} 
                className={`image-option ${coverImage === img.url && !customImageUrl ? 'selected' : ''}`}
                onClick={() => {
                  setCoverImage(img.url);
                  setCustomImageUrl('');
                }}
              >
                <img src={img.url} alt={img.label} />
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '16px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Or enter a custom image URL:</span>
            <input 
              type="url" 
              className="form-control" 
              style={{ marginTop: '4px' }}
              placeholder="https://images.unsplash.com/..."
              value={customImageUrl}
              onChange={(e) => {
                setCustomImageUrl(e.target.value);
              }}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="postDesc">Short Description</label>
          <textarea 
            id="postDesc" 
            className="form-control" 
            rows="3" 
            placeholder="A brief teaser sentence or summary of the recipe to display on cards..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="postContent">Full Blog Article / Recipe Story</label>
          <textarea 
            id="postContent" 
            className="form-control" 
            rows="8" 
            placeholder="Introduce your recipe, share chef tips, explain history, etc..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Ingredients Checklist</label>
          <div className="dynamic-items-container">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="dynamic-item-row">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. 2 tablespoons butter, melted"
                  value={ingredient}
                  onChange={(e) => handleIngredientChange(index, e.target.value)}
                  required
                />
                <button 
                  type="button" 
                  className="btn-action delete"
                  onClick={() => handleRemoveIngredient(index)}
                  title="Remove Ingredient"
                >
                  <Trash size={16} />
                </button>
              </div>
            ))}
          </div>
          <button 
            type="button" 
            className="btn-add-item" 
            onClick={handleAddIngredient}
            style={{ marginTop: '8px' }}
          >
            <Plus size={16} /> Add Ingredient
          </button>
        </div>

        <div className="form-group">
          <label>Preparation Steps (Instructions)</label>
          <div className="dynamic-items-container">
            {instructions.map((step, index) => (
              <div key={index} className="dynamic-item-row">
                <span style={{ fontWeight: '600', color: 'var(--text-muted)', minWidth: '24px' }}>
                  {index + 1}.
                </span>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder={`Step ${index + 1} details...`}
                  value={step}
                  onChange={(e) => handleInstructionChange(index, e.target.value)}
                  required
                />
                <button 
                  type="button" 
                  className="btn-action delete"
                  onClick={() => handleRemoveInstruction(index)}
                  title="Remove Step"
                >
                  <Trash size={16} />
                </button>
              </div>
            ))}
          </div>
          <button 
            type="button" 
            className="btn-add-item" 
            onClick={handleAddInstruction}
            style={{ marginTop: '8px' }}
          >
            <Plus size={16} /> Add Step
          </button>
        </div>

        <div className="form-actions-row">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn-submit" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Save size={18} />
            Save Post
          </button>
        </div>
      </form>
    </div>
  );
}
